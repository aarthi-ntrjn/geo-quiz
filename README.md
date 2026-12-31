# GeoQuiz

A simple states-and-capitals quiz for learning 50 state capitals.

The GeoQuiz logo has a white circular head with two solid eyes and a smile.
The bottom half of the head is outside the image frame. Earth sits on top,
with the GeoQuiz name above it.
It appears just before "Welcome to GeoQuiz" and as the app icon.

Every screen has **Back** and **Home** buttons. Home returns to the welcome
screen. Back returns from a game to Games, from Games or Learning to the
welcome screen, and from results to the completed quiz. Back is disabled on
the welcome screen because there is no earlier screen.

The welcome screen offers Games and Learning, with a spinning Earth and
"Learn about the world" underneath. The Earth stays still when your device
is set to reduce motion.

Games opens a menu with **States and Capitals**, **Practices**, and
**Drag and Drop**. The first two start a 10-question quiz with answer feedback.
Use **Back** to return to the welcome screen.

Practices shows a hint below each question's controls: the capital's first
letter and letter count, excluding spaces. Hints update for every question
and remain available when replaying Practices; the regular quiz has no hints.

In Drag and Drop, five locations are numbered on a blank U.S. state map.
Drag a state onto its location, then its capital onto the same location.
Wrong matches stay available to try again. You can also select a card and
tap a location, or use Tab and Enter/Space. Complete all five pairs to play
again. Alaska and Hawaii appear as insets. Map geometry is stored locally
and adapted from [us-atlas](https://github.com/topojson/us-atlas); see
[MAP-LICENSE](./MAP-LICENSE).

Leaving Drag and Drop clears its cards and any floating drag preview.
Press Escape to cancel a drag; interrupted drags also stop when focus or
pointer capture is lost.

Learning asks **What would you like to learn about?** Type a topic or question
to see a simple explanation, or press **Explain**. Built-in lessons cover the
world, states, capitals, continents, oceans, countries, and all 50 U.S. states
and their capitals. These local lessons do not use an AI service; unsupported
topics show a message with suggested topics. The full state-capital list is
still available below the explanation.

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