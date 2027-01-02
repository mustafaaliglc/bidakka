exec(open('ses_lib.py').read())
groove(.1,2.3,[[60,64,67],[57,60,64]],drum=.6)          # (basla, bit, akorlar, davul gucu)
add(whoosh(.6,400,5000,.5,1.5),2.1,0,.3)                 # sahne gecisi
groove(2.6,5.1,[[53,57,60],[55,59,62]])
ching(2.9)
balonlar([(.4,'D'),(2.9,'P')])                           # LINES ile ayni saniyeler
bitir()
