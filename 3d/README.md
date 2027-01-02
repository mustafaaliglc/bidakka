# Bi Dakka 3D stüdyo (Defne & Piko)

Three.js ile çizilen dikey (1080x1920, 30 fps) Shorts. Gerekenler: Node, `google-chrome`, `ffmpeg`, Python + numpy.

```
cp bolumler/sablon.js bolumler/BOLUM.js && cp bolumler/sablon.ses.py bolumler/BOLUM.ses.py
./yap.sh kare BOLUM 0.5 2 4 6 ...   # cikti/kareler.jpg: önce buna bak, kusurları düzelt
./yap.sh video BOLUM                # cikti/BOLUM.mp4 (30 sn video yaklaşık 8-12 dk; arka planda çalıştır)
```

Yükleme sırası: `lib.js` (karakterler, karlı tepe `hill`, gemi) → `ortak.js` (kamera, balon, panel, abone kapanışı) → `bolumler/BOLUM.js` → `son.js`. Hepsi aynı kapsamda; aynı adı iki kez `const` ile tanımlama.

**Örnekler:** `venus.js` (uzay, gezegen, gemi, eriyen gemi, termometre), `apple.js` (stant, zaman tüneli, garaj, pasta grafiği, para kulesi), `sablon.js` (en kısa hali). Yeni bölüm yazmadan önce ikisini de oku.

## Hazır parçalar
- `put(sahne, defne|piko, x, y, z, dönüş, ölçek)` — normal duruş: Defne x -.78 dönüş .25; Piko x .85 y .1 dönüş -.28
- `defne.pose({look,nod,tilt,talk,blink,brow,browA,L,Rr,Lf,Rf,wide,sq,mouth:'smile'|'sad'|'flat',soot})`, `defne.helm.visible` (kask)
- `piko.pose({t,look,nod,tilt,talk,blink,eye:'n'|'h'|'x',L,Rr,Lf,Rf,hot,lean})`
- Kollar: `L`/`Rr` yana açı (.3 aşağı, 2.4 havada), `Lf`/`Rf` öne. `look` artı = ekranın sağına.
- `at([kamera],[bakılan nokta])`, `mix`, `lerp`, `ss(a,b,t)` yumuşak geçiş, `back(k)` zıplayarak belirme, `clamp`
- `mesh(geometri, M('#renk', pürüz), [x,y,z], [ölçek])`, `G(...)` grup, `glow(renk, boy)`, `puff`, `sky`, `sun`, `ground`, `dust`+`anim`, `fbm`, `tube`, `txt`
- `panel(t,basla,bit,y,yükseklik,çizim)`, `big(yazı,x,y,punto)`, `prj(nesne,x,y,z)` 3D noktayı ekrana çevirir
- Ses (`ses_lib.py`): `groove`, `add(ses,saniye,pan,yankı)`, `bell pluck pad bass kick hat clap pop whoosh thud ching horn`, `balonlar`, `bitir`

## Kurallar
- Her şey yalnızca `t` saniyesine bağlı olsun (`Math.random`, saat, CSS animasyonu yok; `rnd()` kullan).
- Aynı anda tek balon; balon en çok 2 satır, satır başına en çok 15 karakter; ekranda en az 1,3 sn.
- Yazı/panel üstte (y 130-650), karakterler ortada; alt %15 boş kalsın. Balon paneli, karakter kadrajı kapatmasın.
- Marka logosu, gerçek kişi ve tanınmış çizgi karakter çizme.

Yazı tipi: Poppins (SIL Open Font License, `f/OFL.txt`).
