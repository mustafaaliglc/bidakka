#!/bin/bash
# Kullanim:  ./yap.sh kare BOLUM 1.5 4 7.2 ...   -> cikti/kareler.jpg (kontrol sayfasi)
#            ./yap.sh video BOLUM                -> cikti/BOLUM.mp4  (yaklasik 8-12 dk)
set -e; cd "$(dirname "$0")"; mkdir -p cikti; MOD=$1; B=$2; shift 2
[ -d node_modules ] || npm install --no-audit --no-fund --silent
{ grep '^import' lib.js; echo "(async()=>{await document.fonts.load('800 78px Pop','Keşke ığİ%\$');"; grep -v '^import' lib.js | sed "s/^(async()=>{await document.fonts.load.*//"; cat ortak.js bolumler/$B.js son.js; echo "})();"; } > main.js
npx esbuild main.js --bundle --minify --log-level=warning --outfile=b.js
if [ "$MOD" = kare ]; then
  (cd cikti; rm -f s_*.jpg); node cap.mjs still "$@"; mv s_*.jpg cikti/; i=0; a=(); f=""; h=""; l=""
  for t in "$@"; do a+=(-i cikti/s_$t.jpg); f="$f[$i]scale=400:-2[a$i];"; h="$h[a$i]"; l="$l${l:+|}$((i%6*400))_$((i/6*710))"; i=$((i+1)); done
  if [ $i -gt 1 ]; then ffmpeg -v error -y "${a[@]}" -filter_complex "$f${h}xstack=inputs=$i:layout=$l:fill=black" -frames:v 1 cikti/kareler.jpg; else cp cikti/s_$1.jpg cikti/kareler.jpg; fi; echo "cikti/kareler.jpg hazir"; exit; fi
S=$(node cap.mjs sure); N=$(python3 -c "print(round($S*30))"); M=$((N/2)); echo "sure $S sn, $N kare"
python3 - "$S" < bolumler/$B.ses.py
rm -f a.mp4 b.mp4; node cap.mjs video 0 $M 30 a.mp4 & P1=$!; node cap.mjs video $M $N 30 b.mp4 & P2=$!; wait $P1; wait $P2
printf "file a.mp4\nfile b.mp4\n" > l.txt
ffmpeg -v error -y -f concat -i l.txt -i snd.wav -map 0:v -map 1:a -c:v copy -af "volume=1.5dB,aresample=176400,alimiter=limit=0.8:level=false,aresample=44100" -c:a aac -b:a 192k -shortest -movflags +faststart cikti/$B.mp4
rm -f a.mp4 b.mp4 l.txt *.prog snd.wav; ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv cikti/$B.mp4; echo "cikti/$B.mp4 hazir"
