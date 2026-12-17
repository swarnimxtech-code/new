# SecondSense (real-time on-device detection)
Model: TensorFlow.js + COCO-SSD (ssdlite_mobilenet_v2, 80 classes). Not a safety device.

## Run
1. `./setup.sh`   (once, needs internet; Windows: use Git Bash or WSL)
2. `python3 -m http.server 8080`
3. Open http://localhost:8080 in Chrome (camera works on localhost).

## Phone
Camera needs HTTPS. Upload this folder to Netlify / Vercel / GitHub Pages, or run
`npx localtunnel --port 8080` and open the https URL on the phone. Open once online so the
model and service worker cache, then it works offline.

## Test
1 person, 2 chair, 3 move an object (box follows), 4 Stop (camera light off),
5 after "Model status: ... cached" turn on airplane mode and keep detecting, 6 deny permission (error shown, no fake detections).
