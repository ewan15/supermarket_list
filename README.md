# Supermarket List

This app now works well on iPhone as a simple home-screen web app.

## Fastest way to use it on iPhone

1. Put the folder on any simple static host.
2. Open the site in Safari on your iPhone.
3. Tap `Share` -> `Add to Home Screen`.
4. Launch it from your home screen.

## Local testing on your Mac

From this folder, run:

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080` on your Mac.

## Notes

- Lists are saved in the browser with `localStorage`.
- The app includes a manifest and service worker for install/offline support.
- On iPhone, use Safari for the best home-screen behavior.
