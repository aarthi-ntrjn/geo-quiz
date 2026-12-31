# GeoQuiz

A simple states-and-capitals quiz for learning 50 state capitals.

The welcome screen offers Games and Learning, with a spinning Earth and
"Learn about the world" underneath. The Earth stays still when your device
is set to reduce motion.

Games opens a menu with **States and Capitals** and **Practices**. Both
currently start a 10-question quiz with answer feedback. Use **Back** to
return to the welcome screen.

## Run it

Open `index.html` directly in a web browser, or start a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Install on a phone or tablet

GeoQuiz includes PWA installation metadata, so it can be installed on iPhone,
iPad, and Android:

- **Android:** open the site in Chrome, then choose **Install app**.
- **iPhone or iPad:** open the site in Safari, tap **Share**, then choose
  **Add to Home Screen**.

PWA installation works most reliably over HTTPS. Apple Watch requires a
separate native watchOS companion app.