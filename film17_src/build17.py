import wave,json,random,numpy as np
L=json.load(open('lines.json'));SR=24000;GAP=1.0;LEAD=7.0;OUTRO=12.0
random.seed(17);rng=np.random.default_rng(17)
def sc(bg,a=(),**o):return dict(bg=bg,a=list(a),o=o)
S=dict(
 vrun=sc('village',['eli@100>>900']),vwalk=sc('village',['eli@250>600']),
 ring=sc('church',['eli@250!'],ring=1,shake=1),church=sc('church',['eli@950<!']),
 path=sc('path',['eli@150>700']),castle=sc('castle',bats=1),castle2=sc('castle'),
 gate=sc('gate',['eli@250>520'],open=1),gate2=sc('gate',['eli@900<!'],bats=1),
 hall=sc('hall',['eli@250>560']),hall2=sc('hall',['eli@640!']),
 stairs=sc('stairs',['eli@250!','varek@950<']),stairsV=sc('stairs',['varek@640']),
 fVarek=sc('hall',['varek@640'],big=1),fEli=sc('hall',['eli@640!'],big=1),fEliS=sc('hall',['eli@640'],big=1),
 eyes=sc('stairs',['varek@640'],big=1),
 fire=sc('fire',['eli@300!','varek@950<'],flash=1,speed=1),fireR=sc('fire',['eli@100>>1100'],speed=1),
 swarm=sc('swarm',['eli@640!^'],shake=1),swarm2=sc('swarm',['varek@640^'],big=1),
 stairsD=sc('stairs',['eli@300>>900'],speed=1),
 crypt=sc('crypt',['eli@250>520!']),crypt2=sc('crypt',['eli@640!'],big=1),
 girl=sc('crypt',['eli@250!','mira@900<s']),miraB=sc('crypt',['mira@640'],big=1),
 garlic=sc('hall',['eli@350^','varek@900<']),garlic2=sc('hall',['eli@300>>700'],speed=1),
 fangs=sc('hall',['varek@640'],big=1),burnV=sc('sunray',['varek@900<!','eli@300']),
 sunray=sc('sunray',['eli@300']),sunray2=sc('sunray',['mira@900<','eli@300']),
 dawn=sc('dawn',['eli@300>>750','mira@150>>600'],speed=1),dawn2=sc('dawn',['eli@640'],big=1),
 ash=sc('ash'),endc=sc('endcastle'),
 sister=sc('window',['mira@640'],big=1),window=sc('window',['mira@640'],bats=1),windowE=sc('window',['eli@900<!','mira@400']),
 rule=sc('rules',rule=["NEVER GO OUT AFTER DARK","NEVER INVITE A STRANGER IN","NEVER LOOK A VAMPIRE IN THE EYE"],hl=2),
)
POOL=[(0,0,['vwalk','ring','church','vrun'],'THE VILLAGE'),(1,3,['ring','vrun','church','path'],'THE VILLAGE'),
(4,5,['castle','gate','castle2','gate2'],'THE CASTLE'),(6,6,['hall','stairs','hall2'],'THE CASTLE'),
(7,8,['stairs','stairsV','fVarek','eyes'],'THE CASTLE'),(9,13,['fVarek','eyes','stairs','fEli','hall2'],'THE CASTLE'),
(14,14,['rule','fEli','fire','rule'],'THE CASTLE'),(15,16,['fire','fEliS','fire'],'THE CASTLE'),(17,18,['swarm','swarm2','fireR','swarm'],'THE CASTLE'),
(19,20,['stairsD','crypt','crypt2'],'THE CRYPT'),(21,23,['girl','crypt','miraB','crypt2'],'THE CRYPT'),(24,25,['fVarek','girl','fEli'],'THE CRYPT'),
(26,28,['garlic','fangs','garlic2','fEli'],'THE CRYPT'),(29,30,['fVarek','swarm','fire'],'THE CRYPT'),
(31,31,['sunray','crypt'],'DAWN'),(32,33,['sunray2','miraB','sunray'],'DAWN'),(34,35,['burnV','fire','hall'],'DAWN'),
(36,37,['dawn','sunray','burnV','dawn2'],'DAWN'),(38,38,['dawn2','dawn'],'DAWN'),(39,39,['ash','endc'],'NOON'),
(40,43,['sister','window','windowE','miraB'],'THREE DAYS LATER'),(44,44,['sister','window','fVarek'],'MIDNIGHT'),(45,45,['window','endc','ring'],'MIDNIGHT')]
def pool(i):
    for a,b,p,d in POOL:
        if a<=i<=b:return p,d
shots=[];ci=0
def mk(name,st,dur,words=(),sp='ELI',day=None,pal=None,talk=None):
    global ci
    s=S[name];o=dict(s['o']);cam='in' if ci%2==0 else 'out';ci+=1
    if ci%3==0:o['shake']=1
    o['cam']=cam;o['a']=s['a']
    if talk and any(x.startswith(talk) for x in s['a']) and words:o['talk']=talk
    p=pal or ('day' if s['bg'] in('dawn','ash','endcastle') else 'night')
    if s['bg']=='endcastle':p='dusk'
    shots.append(dict(i=len(shots),start=st,dur=dur,day=day,sp=sp,bg=s['bg'],pal=p,o=o,words=[list(w) for w in words],scene=name,cam=cam))
t=LEAD
for j,n in enumerate(['church','vwalk','castle']):shots_start=j
# intro: 3 shots over LEAD with bell
for j,(n,d) in enumerate([('ring',2.4),('vwalk',2.3),('castle',2.3)]):mk(n,sum([2.4,2.3,2.3][:j]),d,day='BRINDLE HOLLOW')
lines=[];segs=[];last=None
for i,l in enumerate(L):
    w=wave.open(f'out/vo/{i:03d}.wav');n=w.getnframes();d=n/w.getframerate()
    a=np.frombuffer(w.readframes(n),dtype=np.int16).astype(np.float32)/32768
    segs.append((t,a));lines.append((t,d))
    span=d+GAP;k=max(1,round(span/3.0))
    while span/k>4:k+=1
    while span/k<2 and k>1:k-=1
    per=span/k;p,day=pool(i);sp=l['speaker'].upper();ws=l['text'].split()
    tot=sum(len(x)+2 for x in ws);c=0;wt=[]
    for x in ws:wt.append((x,d*c/tot,d*(c+len(x)+2)/tot));c+=len(x)+2
    for j in range(k):
        nm=p[(j+i)%len(p)]
        if nm==last:nm=p[(j+i+1)%len(p)]
        last=nm;s0=j*per;s1=s0+per
        sw=[(x,max(0,a0-s0),min(per,b0-s0)) for x,a0,b0 in wt if s0<=a0<s1]
        mk(nm,t+s0,per,sw,sp,day,talk=l['speaker'].lower())
    t+=span
for j,n in enumerate(['church','endc','window','ring']):mk(n,t+j*3,3,day='THE END' if j>=2 else 'TONIGHT')
total=t+OUTRO
json.dump(dict(shots=shots,total=total),open('out/timeline.json','w'))
print('shots',len(shots),'total',round(total,1),min(s['dur'] for s in shots),max(s['dur'] for s in shots))
N=int(total*SR);m=np.zeros(N,np.float32);tt=np.arange(N)/SR
m+=.05*np.sin(2*np.pi*55*tt)+.03*np.sin(2*np.pi*82.4*tt+np.sin(tt*.3))+.02*np.sin(2*np.pi*110*tt)
m*=.7+.3*np.sin(2*np.pi*tt/9)
wind=np.convolve(rng.normal(0,1,N),np.ones(300)/300,'same');m+=.12*wind*(.5+.5*np.sin(tt*.4))
def add(at,x):
    s=int(at*SR)
    if s>=N:return
    e=min(N,s+len(x));m[s:e]+=x[:e-s]
x=np.arange(int(.18*SR))/SR;hb=.12*np.sin(2*np.pi*50*x)*np.exp(-x*22)
for b in np.arange(2,total-1,1.1):add(b,hb)
xb=np.arange(int(2.5*SR))/SR;bell=.22*(np.sin(2*np.pi*196*xb)+.5*np.sin(2*np.pi*392*xb)+.3*np.sin(2*np.pi*587*xb))*np.exp(-xb*1.8)
for k in range(13):add(.2+k*.5,bell)
for k in range(13):add(total-OUTRO+1+k*.7,bell)
for s in shots:
    st=s['start']
    if s['cam']=='in':
        d=min(.5,s['dur']);y=rng.normal(0,1,int(d*SR));y=np.convolve(y,np.ones(40)/40,'same');y*=np.linspace(0,1,len(y))**2*.14;add(st+s['dur']-d,y)
    if s['o'].get('shake'):
        y=np.arange(int(.9*SR))/SR;add(st,.35*np.sin(2*np.pi*(70-30*y)*y)*np.exp(-y*6))
    if s['bg']=='swarm':
        for j in range(5):add(st+.2+j*.35,rng.normal(0,1,1800)*np.exp(-np.arange(1800)/280)*.14)
    if s['bg']=='fire' and s['o'].get('flash'):add(st,rng.normal(0,1,6000)*np.exp(-np.arange(6000)/1500)*.25)
for at,a in segs:add(at,a)
m=np.clip(m,-.98,.98)
w=wave.open('out/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype(np.int16).tobytes());w.close()
