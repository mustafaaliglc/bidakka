import numpy as np, wave
sr=44100;import sys
D=float(sys.argv[1]);N=int(sr*D);rng=np.random.default_rng(3)
L=np.zeros(N+sr*3);Rr=L.copy();send=L.copy()
def add(x,t,pan=0,rev=.2):
    i=int(t*sr);n=min(len(x),len(L)-i)
    if n<=0:return
    L[i:i+n]+=x[:n]*np.cos((pan+1)*np.pi/4)*1.3;Rr[i:i+n]+=x[:n]*np.sin((pan+1)*np.pi/4)*1.3;send[i:i+n]+=x[:n]*rev
T=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
def bell(m,d=1.2,a=.1):x=T(d);f=hz(m);return a*(np.sin(2*np.pi*f*x)*np.exp(-x*4)+.35*np.sin(2*np.pi*f*3.0*x)*np.exp(-x*9)+.12*np.sin(2*np.pi*f*5.4*x)*np.exp(-x*16))*np.minimum(x/.004,1)
def pluck(m,d=.5,a=.09):x=T(d);f=hz(m);return a*sum(np.sin(2*np.pi*f*k*x)/k*np.exp(-x*(6+3*k)) for k in range(1,7))*np.minimum(x/.003,1)
def pad(ms,d,a=.03):
    x=T(d);e=np.minimum(x/.5,1)*np.minimum((d-x)/.5,1);return a*e*sum(np.sin(2*np.pi*hz(m)*c*x+p)+.3*np.sin(4*np.pi*hz(m)*c*x) for m in ms for c,p in((1.003,0),(.997,1)))
def bass(m,d=.3,a=.2):x=T(d);f=hz(m);return a*np.tanh(1.6*(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x)))*np.exp(-x*5)*np.minimum(x/.005,1)*np.minimum((d-x)/.03,1)
def kick(a=.42):x=T(.28);return a*np.sin(2*np.pi*(48*x+90*(1-np.exp(-x*32))/32))*np.exp(-x*13)
def nz(d):return rng.standard_normal(int(d*sr))
def hp(x):return np.diff(x,prepend=0)
def hat(a=.03):x=T(.06);return a*hp(nz(.06))*np.exp(-x*70)
def clap(a=.11):x=T(.18);return a*hp(nz(.18))*np.exp(-x*24)
def band(x,f0,f1):# swept lowpass-ish noise
    y=np.zeros_like(x);b=0;c=0;n=len(x);f=np.geomspace(f0,f1,n);k=1-np.exp(-2*np.pi*f/sr)
    for i in range(n):
        b+=k[i]*(x[i]-b);c+=k[i]*(b-c);y[i]=b-.0*c
    return y-np.convolve(y,np.ones(400)/400,'same')
def whoosh(d,f0,f1,a,shape=.5):x=np.linspace(0,1,int(d*sr));e=np.sin(np.pi*x**shape)**2;return a*band(nz(d),f0,f1)[:len(x)]*e
def pop(f=520,a=.16):x=T(.1);return a*np.sin(2*np.pi*(f*x+f*3.2*x*x))*np.exp(-x*34)*np.minimum(x/.003,1)

def groove(t0,t1,prog,lead=None,drum=1):
    b=0;t=t0
    while t<t1-.01:
        c=prog[(b//4)%len(prog)]
        if b%4==0:add(pad(c,min(2.2,t1-t+.3),.018),t,0,.4)
        if drum:add(kick(.36*drum),t,0,.02);add(hat(.028),t+.25,.3,.1);b%2 and add(clap(.07*drum),t,0,.25)
        add(bass(c[0]-24+12*(b%2),.3,.16),t,0,.02);add(bass(c[0]-12,.16,.1),t+.25,0,.02)
        for q in range(4):add(pluck(c[q%3]+12+12*(q==3),.4,.05),t+q*.125,(-1)**q*.45,.35)
        b+=1;t+=.5
def thud(t):x=T(.35);add(.45*np.sin(2*np.pi*(45*x+60*(1-np.exp(-x*25))/25))*np.exp(-x*11),t,0,.15)
thud(8.95)
def ching(t,a=.1):
    for m in(88,93,100):add(bell(m,1.4,a),t,.1,.5)
def horn(m,d,a=.06,bend=0):
    x=T(d);f=hz(m)*(1+bend*(x/d)**2+.008*np.sin(2*np.pi*5.5*x)*(x>.15));p=2*np.pi*np.cumsum(f)/sr;return a*np.tanh(1.5*sum(np.sin(k*p)/k**1.3 for k in range(1,8)))*np.minimum(x/.04,1)*np.minimum((d-x)/.08,1)
def balonlar(L):
    """L: [(saniye,'D' ya da 'P')] balon acilis sesleri"""
    for a,w in L:add(pop(430 if w=='D' else 620,.2),a,-.2 if w=='D' else .2,.15)
def bitir():
    global L,Rr
    s=D-2.4                                   # abone kapanisi
    for k,m in enumerate([72,76,79,84]):add(bell(m,1.2,.08),s+.1+k*.12,(-1)**k*.3,.5)
    for b in range(4):add(kick(.34),s+.1+b*.5,0,.02);add(hat(),s+.35+b*.5,.3,.1);add(bass([48,48,53,55][b]-12,.3,.16),s+.1+b*.5,0,.02)
    add(pop(900,.22),s+1.1,0,.2);ching(s+1.15,.07)
    out=np.stack([L,Rr]);ir=np.exp(-T(1.3)*4.5);res=[]
    M=len(L)+len(ir);F=np.fft.rfft(send,M)
    for ch in range(2):
        h=rng.standard_normal(len(ir))*ir*.02;res.append(out[ch]+np.fft.irfft(F*np.fft.rfft(h,M),M)[:len(L)])
    o=np.stack(res)[:,:N];o*=np.minimum(1,(D-np.arange(N)/sr)/.25);o=np.tanh(o*1.5);o*=.89/np.abs(o).max()
    w=wave.open('snd.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o.T*32767).astype(np.int16).tobytes());w.close()
