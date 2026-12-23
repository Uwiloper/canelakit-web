#!/usr/bin/env bash
# Arma avisos cortos con la voz de Keka uniendo sus piezas grabadas (las mismas de la app).
# Úsalo solo si no tienes la voz local de Keka (D:\voz-keka) para grabar la frase entera.
# Uso: cd herramientas/voz && bash armar.sh   → deja los MP3 aquí; cópialos a public/audio/ con nombre nuevo.
# Nombres de piezas: como en VozKeka.kt de la app (q/juan-yapeo, s/25, k/50, e/le-yapeo, a/pedro, b/bcp, o/bcp, p/falta-monto).
cd "$(dirname "$0")"
[ -s indice.json ] || curl -s -o indice.json https://voz-keka-cheka.wilmeran12438.workers.dev/v1/indice.json
# nombre: piezas...
frases=(
"keka-yape q/juan-yapeo s/25"
"keka-gasto e/le-yapeo s/85 a/pedro"
"keka-plin q/maria-plineo s/48 k/50"
"keka-sip q/sipeo s/15"
"keka-bcp q/luis-transfirio s/120 b/bcp"
"keka-gasto-banco e/le-transfirio s/200 a/rosa o/bcp"
"keka-falta q/ana-transfirio b/interbank p/falta-monto"
)
for f in "${frases[@]}"; do
  set -- $f; nom=$1; shift
  lista=""; n=0
  for p in "$@"; do
    grep -q "\"$p\"" indice.json && echo "  ¡$p está en faltan!"
    arch="piezas/${p//\//_}.ogg"; mkdir -p piezas
    [ -s "$arch" ] || curl -s --max-time 20 -o "$arch" "https://voz-keka-cheka.wilmeran12438.workers.dev/v1/$p.ogg"
    [ -s "$arch" ] || echo "  falta $p"
    lista="$lista -i $arch"; n=$((n+1))
  done
  filtro=$(for i in $(seq 0 $((n-1))); do printf "[$i:a]"; done)"concat=n=$n:v=0:a=1,aresample=44100[s]"
  ffmpeg -y -loglevel error $lista -filter_complex "$filtro" -map "[s]" -ac 1 -b:a 80k "$nom.mp3" && echo "$nom $(ffprobe -v error -show_entries format=duration -of csv=p=0 $nom.mp3)s"
done
