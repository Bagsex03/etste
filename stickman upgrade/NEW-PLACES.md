# New places

Drawing a place uses more of the user's limit than a ready-made one. Say so in one short sentence, then make it. One new place for each video, unless they ask for more. There are two ways:

1. **You draw it** as an `.svg`. Works for any place, needs nothing from the user.
2. **The user uploads a picture** (`.png` or `.jpg`): from an AI picture tool, or a photo. Offer this when they want more detail (especially for low-poly 3D-ish city streets or softly blurred indoor close-ups). A photo works, but the people look pasted on it; say so.

```json
"places": {
  "overpass-street": { "picture": "./overpass-street.svg", "tint": "#fff4e4" },
  "sari-sari": { "picture": "./sari-sari.svg", "front": [ { "file": "./sari-sari-front.svg", "z": -2 } ] },
  "beach": { "picture": "./beach.png", "feet": 0.8, "tall": 0.43, "tint": "#fff4e4" }
}