#!/bin/sh
# Regenerates the icons in public/ after changing an SVG. Needs ImageMagick
# with librsvg.
set -e
cd "$(dirname "$0")"

opaque() {
  magick -background "#0b0e13" -density 600 "$1" -resize "$2x$2" -flatten -alpha off -strip "PNG24:$3"
}

opaque app-icon.svg 180 ../public/apple-touch-icon.png
opaque app-icon.svg 192 ../public/icon-192.png
opaque app-icon.svg 512 ../public/icon-512.png
opaque app-icon-maskable.svg 512 ../public/icon-maskable-512.png

magick -background none -density 600 ../public/favicon.svg \
  -define icon:auto-resize=16,32,48 -strip ../public/favicon.ico
