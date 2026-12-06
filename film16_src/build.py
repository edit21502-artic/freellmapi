import wave,json,math,random,numpy as np
L=json.load(open('lines.json'));SR=24000;GAP=1.0;LEAD=7.0;OUTRO=12.0
random.seed(16)
POOL=[(0,3,['village','church','village','hunt']),(4,5,['castle','gate','hunt']),(6,6,['hall','stairs','hall']),(7,8,['stairs','face','eyes']),
(9,13,['face','eyes','hall','eliface','fangs']),(14,16,['eliface','hall','fire']),(17,18,['swarm','fire','swarm']),(19,20,['stairs','crypt']),
(21,23,['girl','crypt','sister','eyes']),(24,25,['face','girl','eliface']),(26,28,['garlic','fangs','burn','eliface']),(29,30,['face','swarm','fire']),
(31,31,['sunray','crypt']),(32,33,['sister','sunray','face']),(34,35,['burn','fire','hall']),(36,37,['dawn','sunray','burn']),(38,38,['eliface','dawn']),
(39,39,['ash','endcastle']),(40,43,['sister','window','girl','eyes']),(44,44,['eyes','girl','fangs']),(45,45,['window','endcastle','church'])]
def pool(i):
    for a,b,p in POOL:
        if a<=i<=b:return p
CAMS=['zoom','punch','push','whip','zoom','pull','punch']
FOC={'castle':(.5,.42),'face':(.5,.4),'fangs':(.5,.55),'girl':(.5,.45),'sister':(.5,.45),'window':(.5,.45),'endcastle':(.5,.55),'burn':(.5,.6),'church':(.5,.2)}
shots=[];lines=[];segs=[];t=LEAD;last=None;ci=0
def mk(sc,st,dur,**k):
    global ci
    cam=CAMS[ci%len(CAMS)];ci+=1
    fx,fy=FOC.get(sc,(.5,.5));fx+=random.uniform(-.12,.12);fy+=random.uniform(-.08,.08)
    shots.append(dict(scene=sc,start=st,dur=dur,cam=cam,f=[fx,fy],shake=cam in('zoom','punch','whip'),flash=cam in('punch','whip'),**k))
mk('village',0,2.5,title='BRINDLE HOLLOW',sub='A vampire story')
mk('church',2.5,2.2,title='BRINDLE HOLLOW',sub='A vampire story')
mk('castle',4.7,2.3)
for i,l in enumerate(L):
    w=wave.open(f'out/vo/{i:03d}.wav');n=w.getnframes();d=n/w.getframerate()
    a=np.frombuffer(w.readframes(n),dtype=np.int16).astype(np.float32)/32768
    segs.append((t,a));lines.append(dict(s=t,e=t+d,text=l['text'],sp=l['speaker']))
    span=d+GAP;k=max(1,round(span/3.0))
    while span/k>4:k+=1
    while span/k<2 and k>1:k-=1
    p=pool(i);per=span/k
    for j in range(k):
        sc=p[(j+i)%len(p)]
        if sc==last:sc=p[(j+i+1)%len(p)]
        mk(sc,t+j*per,per);last=sc
    t+=span
for j,sc in enumerate(['church','endcastle','eyes','village']):
    mk(sc,t+j*3,3,**({'title':'THE END','sub':'More stories every week'} if j>=2 else {}))
total=t+OUTRO
json.dump(dict(shots=shots,lines=lines,total=total),open('out/timeline.json','w'))
print('shots',len(shots),'total',round(total,1),'dur',round(min(s['dur'] for s in shots),2),round(max(s['dur'] for s in shots),2))
N=int(total*SR);m=np.zeros(N,np.float32);rng=np.random.default_rng(1);tt=np.arange(N)/SR
m+=.05*np.sin(2*np.pi*55*tt)+.03*np.sin(2*np.pi*82.4*tt+np.sin(tt*.3))+.02*np.sin(2*np.pi*110*tt)
m*=.7+.3*np.sin(2*np.pi*tt/9)
wind=np.convolve(rng.normal(0,1,N),np.ones(300)/300,'same');m+=.12*wind*(.5+.5*np.sin(tt*.4))
def add(at,x):
    s=int(at*SR)
    if s>=N:return
    e=min(N,s+len(x));m[s:e]+=x[:e-s]
x=np.arange(int(.18*SR))/SR;hb=.12*np.sin(2*np.pi*50*x)*np.exp(-x*22)
for b in np.arange(2,total-1,1.1):add(b,hb)
for s in shots:
    st=s['start']
    if s['cam'] in('zoom','whip'):
        d=min(.5,s['dur']);x=rng.normal(0,1,int(d*SR));x=np.convolve(x,np.ones(40)/40,'same');x*=np.linspace(0,1,len(x))**2*.14;add(st+s['dur']-d,x)
    if s['cam']=='punch':
        x=np.arange(int(.9*SR))/SR;add(st,.35*np.sin(2*np.pi*(70-30*x)*x)*np.exp(-x*6))
    if s['scene']=='swarm':
        for j in range(5):add(st+.2+j*.35,rng.normal(0,1,1800)*np.exp(-np.arange(1800)/280)*.14)
for at,a in segs:add(at,a)
m=np.clip(m,-.98,.98)
w=wave.open('out/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype(np.int16).tobytes());w.close()
