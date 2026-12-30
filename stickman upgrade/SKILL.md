---
name: stickman-shorts
description: Make a vertical 2D/stylized cartoon short (1080x1920 mp4) with cute big-head stickman characters (rosy cheeks, expressive thick brows, stitched layered tops, thin dark limbs), vibrant or low-poly stylized street/indoor backgrounds, episode explainer overlays with color-coded numbered pills, speech bubbles, talking mouths, bold outlined pop captions, sound effects and music. Made for free Claude accounts, in Claude chat with code execution. Use when the user asks for a stickman video, a stickman short, a cartoon story short, a Tagalog/English commute or how-to explainer, or an animated story for Reels, TikTok or Shorts.
---

# Stickman shorts

You write one file, `story.json`. The scripts draw the people, the places, the overlays, the captions and the sound. Write no drawing code; the only things you ever draw are a new place or object, as an `.svg`.

Many users are on a phone. Keep messages short, show pictures, and never ask them to run a command.

**Save usage.** The user has a free account with a small usage limit. Aim for one finished video in two turns: first the pictures, then the video.
- About 20 seconds: 3 scenes, 5 to 7 lines. If the user asks for longer, say once that it uses more of their limit, then do it.
- Use the ready-made places unless the user asks for another one.
- Do not read the scripts or the example files, unless `NEW-PLACES.md` sends you there. Do not explain your steps.
- Fix what `check` lists and what is plainly wrong in the pictures. Then stop polishing and let the user decide.

## Visual Style

Match this bold, mobile-first Reels/TikTok explainer look:
- **Characters:** Cute big-head round faces, soft pink blush/cheeks, expressive thick eyebrows, dark spiky/clean hair, bright smiling or reactive mouths, layered/stitched tops (blue, yellow, etc.), optional backpack, and thin dark stick limbs.
- **Backgrounds:** Vibrant, slightly blurred indoor scenes for close-ups, or warm low-poly/stylized city streets (e.g., under an elevated train/overpass with shops like a *botika* and commuters) for wide explainer shots.
- **Captions:** Heavy bold white sans-serif text with a thick black outline/drop shadow near the bottom center so every word pops on a phone screen.
- **Explainer Title Overlay (optional, for Scene 1):**
  - Top-left blue pill badge (e.g., `EPISODE 03`)
  - Stacked huge bold white title with thick black outline (e.g., `PAANO` / `MAG-COMMUTE?`)
  - Yellow highlight pill badge for the route or topic (e.g., `MONUMENTO -> CUBAO`)
  - Left-side vertical list of color-coded numbered pills (green `1`, blue `2`, orange `3`, e.g., `1 JEEP`, `2 BUS`, `3 TREN`)

## Order of work

1. **Story.** If the user gave only a topic, write the short script yourself and go straight on. They approve the script and the pictures together in step 4. Ask a question first only if you cannot start without the answer.
2. **Start.** Make a work folder outside the skill, for example `/home/claude/story`, and write `story.json` there. Use the shape under "story.json" below.
3. **Check.** `node <skill>/scripts/make.mjs check story.json`. The first run installs what it needs. Fix each line under `FIX`, then **look at `out/sheet.jpg`** yourself. Check that people stand in clear spots, that title pills/bubbles do not cover faces, and that the picture shows what the line says.
4. **Show the test pictures, then stop.** The user cannot see files that only you opened. Send `sheet.jpg` as a file in the chat: `check` puts a copy in `/mnt/user-data/outputs/`; share that copy with your file-sharing tool (`present_files` if you have it). Write the lines of the script under it. Ask "Good to go, or should I change something?" and end your turn. Do this every time, also when the story was already approved. Skip it only if the user said that they do not want to see pictures first.
5. **Video, only after the user's OK.** `node <skill>/scripts/make.mjs video story.json --ok`. `--ok` means that the user saw the pictures and said yes. It works in parts and stops by itself after about 150 seconds. If it prints `NOT FINISHED`, run the same command again until it prints `DONE`.
6. **Give the user `out/video.mp4`** as a file to download. Tell them that it has no voice yet and how to add one (below).

If the user comes back after their limit ran out, look in the work folder first. If it is still there, run the same `video` command: it goes on from the finished parts. If it is gone, write `story.json` again from the chat.

If the install fails, tell the user to turn on code execution and network access in Settings > Capabilities.

## Voice

There is no built-in voice. Without one, the video has captions, sounds and music. To add a voice, the user uploads audio. When you give them the video, offer both ways in one short message, with the lines written out so that they can read or copy them:

1. **Record it** on their phone.
2. **Use any text-to-speech app or site** they like. They paste the lines and download the audio. With more than one speaker, they pick one voice for each speaker and make one file for each line. Remind them to pick a voice that they may use in their videos.

Any common audio file works (m4a, mp3, wav). Save the files like this, with their own ending:

- One recording: save it as `voice/all.m4a` next to `story.json`. Tell the user to stop for one full second after each line, and to pause less inside a line.
- One file for each line: `voice/1.m4a`, `voice/2.m4a`, ... in the order of the lines.

Then run `check` and `video` again. If only the voice is new, the user does not have to approve the pictures again. The times and the mouths follow the voice. Their own music: `music.mp3` in the same folder. No music: `"music": false` in the story.

## story.json

```json
{
  "style": {
    "character": "bighead-cute",
    "blush": true,
    "thickBrows": true,
    "captionStyle": "bold-white-outline"
  },
  "cast": {
    "kuya": {
      "jacket": "#2c7be5",
      "pants": "#1e2433",
      "hair": "#1b1414",
      "skin": "#f0c29e",
      "hairdo": "spiky",
      "top": "stitched-tee",
      "bottom": "jeans",
      "backpack": "#2c7be5"
    }
  },
  "scenes": [
    {
      "place": "overpass-street",
      "title_card": {
        "badge": "EPISODE 03",
        "badgeColor": "#2d6df6",
        "title": "PAANO\nMAG-COMMUTE?",
        "subtitle": "MONUMENTO -> CUBAO",
        "subtitleColor": "#f7c927",
        "steps": [
          { "num": "1", "label": "JEEP", "color": "#28a745" },
          { "num": "2", "label": "BUS", "color": "#2d6df6" },
          { "num": "3", "label": "TREN", "color": "#f38b2c" }
        ]
      },
      "camera": { "from": { "zoom": 1.05 }, "to": { "on": "kuya", "zoom": 1.25 } },
      "people": [
        { "who": "kuya", "x": 0.25, "z": -0.7, "expr": "smile", "facing": 0, "wave": 1 }
      ],
      "lines": [
        { "who": "kuya", "text": "TARA!", "do": [ { "who": "kuya", "expr": "grin", "word": 0 } ] }
      ]
    }
  ]
}