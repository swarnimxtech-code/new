#!/usr/bin/env bash
# One-time download of the AI libraries and COCO-SSD model so the app runs fully offline.
set -e
cd "$(dirname "$0")"
mkdir -p vendor model
curl -fL https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js -o vendor/tf.min.js
curl -fL https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js -o vendor/coco-ssd.min.js
B=https://storage.googleapis.com/tfjs-models/savedmodel/ssdlite_mobilenet_v2
curl -fL "$B/model.json" -o model/model.json
for f in $(grep -o 'group[0-9]*-shard[0-9]*of[0-9]*' model/model.json | sort -u); do curl -fL "$B/$f" -o "model/$f"; done
echo "Done. Now run: python3 -m http.server 8080  and open http://localhost:8080"
