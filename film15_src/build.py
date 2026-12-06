import wave,json,numpy as np
L=json.load(open('lines.json'));SR=24000;GAP=.6;LEAD=1.2
shots=[];t=LEAD;segs=[]
for i,l in enumerate(L):
    w=wave.open(f'out/vo/{i:03d}.wav');n=w.getnframes();d=n/w.getframerate()
    a=np.frombuffer(w.readframes(n),dtype=np.int16).astype(np.float32)/32768
    segs.append((t,a));shots.append(dict(i=i,start=0,dur=0,text=l['text'],sp=l['speaker'],_t=t,_d=d))
    t+=d+GAP
total=t+1.5
for k,s in enumerate(shots):
    s['start']=0 if k==0 else s['_t']-GAP/2
    end=total if k==len(shots)-1 else shots[k+1]['_t']-GAP/2
    s['dur']=end-s['start']
json.dump(dict(shots=shots,total=total),open('out/timeline.json','w'))
N=int(total*SR);m=np.zeros(N,np.float32);rng=np.random.default_rng(1);tt=np.arange(N)/SR
# drone + slow pulse
m+=.05*np.sin(2*np.pi*55*tt)+.03*np.sin(2*np.pi*82.4*tt+np.sin(tt*.3))+.02*np.sin(2*np.pi*110*tt)
m*=.7+.3*np.sin(2*np.pi*tt/9)
wind=np.convolve(rng.normal(0,1,N),np.ones(300)/300,'same');m+=.12*wind*(.5+.5*np.sin(tt*.4))
def add(at,x):
    s=int(at*SR);e=min(N,s+len(x));m[s:e]+=x[:e-s]
def hit(f,d,g):
    x=np.arange(int(d*SR))/SR;return g*np.sin(2*np.pi*f*x)*np.exp(-x*6)
for k,s in enumerate(shots):
    st=s['start']
    if k==5:
        for j in range(6): add(st+.5+j*.55,rng.normal(0,1,2000)*np.exp(-np.arange(2000)/300)*.25)
    if k in(1,6): add(st+.1,hit(60,1.5,.5))
    if k==10: add(st+.2,hit(48,3,.4))
for at,a in segs: add(at,a*1.0)
m=np.clip(m,-.98,.98)
w=wave.open('out/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype(np.int16).tobytes());w.close()
print(total)
