// node scripts/make.mjs check  story.json          tests the story and draws out/sheet.jpg (two pictures for each scene)
// node scripts/make.mjs video  story.json --ok [--seconds 150]   draws the video; --ok = the user saw the pictures and said yes. Stops cleanly when the time is up: run it again to go on
// Voice files (optional) sit next to story.json: voice/1.m4a, voice/2.m4a ... one for each line, or voice/all.m4a with short stops between the lines
import fs from "node:fs"; import { createHash } from "node:crypto"; import path from "node:path"; import { spawn, spawnSync, execSync } from "node:child_process"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
import { Stage, timeline, mix, SR, EXPRS } from "./engine.mjs";
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), A = path.join(KIT, "assets"), [mode, file, ...rest] = process.argv.slice(2);
if (!["check", "video"].includes(mode) || !file) { console.log("node scripts/make.mjs check|video story.json"); process.exit(1); }
if (mode === "video" && !rest.includes("--ok")) { console.log("NOT STARTED: run check, send sheet.jpg to the user in the chat and wait for their OK. Then run this again with --ok at the end."); process.exit(1); }
const DIR = path.dirname(path.resolve(file)), OUT = path.join(DIR, "out"), opt = (k, d) => { const i = rest.indexOf("--" + k); return i < 0 ? d : Number(rest[i + 1]); }, die = (m) => { console.error(m); process.exit(1); };
fs.mkdirSync(path.join(OUT, "parts"), { recursive: true });

// ---- the two tools it needs; installed once, next to the story ----
const need = createRequire(path.join(DIR, "x.js")), get = (n, v) => { try { return need(n); } catch { console.log("installing", n); try { execSync(`npm install --no-audit --no-fund ${n}@${v}`, { cwd: DIR, stdio: ["ignore", "ignore", "inherit"] }); return need(n); } catch (e) { die(`Could not install ${n}. Turn on network access for code execution, then try again.\n${e.message}`); } } };
if (!fs.existsSync(path.join(DIR, "package.json"))) fs.writeFileSync(path.join(DIR, "package.json"), '{"private":true}');
const cv = get("@napi-rs/canvas", "1.2.1"), ff = spawnSync("ffmpeg", ["-version"]).status === 0 ? "ffmpeg" : get("@ffmpeg-installer/ffmpeg", "1.1.0").path;
cv.GlobalFonts.registerFromPath(path.join(A, "StickPop.ttf"), "StickPop");
const run = (a, o = {}) => { const r = spawnSync(ff, ["-hide_banner", "-nostats", ...a], { maxBuffer: 1 << 30, ...o }); if (r.status) die("ffmpeg: " + String(r.stderr).slice(-600)); return r; };

// ---- voice ----
const pcm = (p) => { const b = run(["-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"]).stdout; return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))); };
const loud = (x) => { const n = SR / 30, o = []; for (let i = 0; i < x.length; i += n) { let s = 0, c = 0; for (let j = i | 0; j < i + n && j < x.length; j++) { s += x[j] * x[j]; c++; } o.push(Math.sqrt(s / Math.max(1, c))); } return o; };
const level = (x) => { const l = loud(x).sort((a, b) => a - b), top = l[Math.floor(l.length * 0.9)] || 1; return x.map((v) => Math.max(-1, Math.min(1, (v * 0.2) / top))); };
const trim = (x) => { const l = loud(x), a = l.findIndex((v) => v > 0.02), b = l.findLastIndex((v) => v > 0.02); return a < 0 ? x : x.slice(Math.max(0, (a - 1) * SR / 30), (b + 3) * SR / 30); };
const split = (x, n) => { // cut one long recording at its n - 1 longest stops
  const l = loud(x), gaps = []; let s = -1; l.forEach((v, i) => { if (v < 0.02) { if (s < 0) s = i; } else { if (s > 0) gaps.push([s, i]); s = -1; } });
  if (gaps.length < n - 1) die(`voice/all has only ${gaps.length + 1} parts, the story has ${n} lines. Record again with a one second stop after each line.`);
  const cut = gaps.sort((a, b) => b[1] - b[0] - a[1] + a[0]).slice(0, n - 1).map(([a, b]) => ((a + b) / 2) * SR / 30 | 0).sort((a, b) => a - b); return [0, ...cut].map((a, i) => x.slice(a, cut[i] ?? x.length)); };
const S = JSON.parse(fs.readFileSync(file, "utf8")), nLines = S.scenes.reduce((a, s) => a + (s.lines?.length ?? 0), 0), V = path.join(DIR, "voice"), vf = fs.existsSync(V) ? fs.readdirSync(V) : [], voice = {};
const all = vf.find((f) => /^all\./i.test(f)); if (all) split(level(pcm(path.join(V, all))), nLines).forEach((x, i) => { voice[i + 1] = trim(x); });
for (const f of vf) { const m = /^(\d+)\./.exec(f); if (m) voice[+m[1]] = trim(level(pcm(path.join(V, f)))); }
const names = (d, e) => fs.readdirSync(path.join(A, d)).filter((f) => f.endsWith(e)).map((f) => f.slice(0, -e.length));
const mine = new Set(), own = (f) => { const p = path.resolve(DIR, f); mine.add(p); return p; }; for (const s of S.scenes ?? []) for (const t of s.things ?? []) if (t.file?.includes("/")) t.file = own(t.file);
for (const p of Object.values(S.places ?? {})) { if (p?.picture) p.picture = own(p.picture); if (Array.isArray(p?.front)) for (const f of p.front) if (f.file) f.file = own(f.file); }
for (const f of mine) if (!fs.existsSync(f)) die(`Fix story.json:\n- there is no file ${f}`);
let T; try { T = timeline(S, Object.fromEntries(Object.entries(voice).map(([k, x]) => [k, { dur: x.length / SR, level: loud(x) }])), { places: names("places", ".jpg"), things: names("things", ".svg"), exprs: EXPRS }); } catch (e) { die(e.message); }

const st = new Stage({ canvas: (w, h) => cv.createCanvas(Math.round(w), Math.round(h)), image: (p) => cv.loadImage(p) }, A, JSON.parse(fs.readFileSync(path.join(A, "places.json"), "utf8")), S, T); try { await st.load(); } catch (e) { die(e.message); }
const c = cv.createCanvas(1080, 1920), g = c.getContext("2d"), secs = (T.frames / 30).toFixed(1);
if (mode === "check") {
  const bad = st.check(g), n = T.scenes.length * 2, cols = Math.min(6, n), sh = cv.createCanvas(cols * 360, Math.ceil(n / cols) * 640), q = sh.getContext("2d");
  T.scenes.forEach((s, i) => [0.3, 0.8].forEach((u, j) => { st.draw(g, Math.round((s.a + (s.b - s.a) * u) * 30)); const k = i * 2 + j; q.drawImage(c, (k % cols) * 360, Math.floor(k / cols) * 640, 360, 640); }));
  fs.writeFileSync(path.join(OUT, "sheet.jpg"), sh.toBuffer("image/jpeg", 88)); console.log(`${secs} s, ${T.scenes.length} scenes, ${T.lines.length} lines. Look at ${path.join(OUT, "sheet.jpg")}`);
  console.log(bad.length ? "FIX:\n- " + bad.join("\n- ") : "CHECK OK"); if (T.est.length) console.log(`no voice for lines ${T.est.join(", ")}: their length is a guess`);
  if (!bad.length) { const up = "/mnt/user-data/outputs", to = path.join(up, "sheet.jpg"); let at = path.join(OUT, "sheet.jpg"); try { if (fs.existsSync(up)) { fs.copyFileSync(at, to); at = to; } } catch {} console.log(`NOW: send ${at} to the user in the chat, ask if it is good to go, and stop. Make the video only after their OK. (Only the voice is new? Then go straight on to the video.)`); }
  process.exit(0);
}
// ---- video, in parts of 5 seconds, so a stopped run loses nothing ----
const stamp = path.join(OUT, "parts/story.txt"), sig = JSON.stringify([S, T, [...mine].map((f) => createHash("sha1").update(fs.readFileSync(f)).digest("hex"))]); if (!fs.existsSync(stamp) || fs.readFileSync(stamp, "utf8") !== sig) { for (const f of fs.readdirSync(path.join(OUT, "parts"))) if (/^p\d+\.mp4$/.test(f)) fs.unlinkSync(path.join(OUT, "parts", f)); fs.writeFileSync(stamp, sig); }
const t0 = Date.now(), max = opt("seconds", 150) * 1000, P = 150, parts = Math.ceil(T.frames / P); let slow = 0;
for (let i = 0; i < parts; i++) {
  const o = path.join(OUT, `parts/p${String(i).padStart(3, "0")}.mp4`); if (fs.existsSync(o)) continue;
  if (Date.now() - t0 + slow > max) { console.log(`PART ${i} of ${parts} done. NOT FINISHED: run the same command again.`); process.exit(0); }
  const a = Date.now(), tmp = o + ".tmp.mp4", x = spawn(ff, ["-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", "1080x1920", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-maxrate", "3200k", "-bufsize", "6400k", "-pix_fmt", "yuv420p", "-g", "150", tmp], { stdio: ["pipe", "inherit", "inherit"] }), end = new Promise((r) => x.on("close", r));
  for (let f = i * P; f < Math.min(T.frames, (i + 1) * P); f++) { st.draw(g, f); if (!x.stdin.write(Buffer.from(c.data()))) await new Promise((r) => x.stdin.once("drain", r)); }
  x.stdin.end(); if (await end) die("ffmpeg stopped"); fs.renameSync(tmp, o); slow = Date.now() - a; console.log(`part ${i + 1} of ${parts}, ${(slow / 1000).toFixed(0)} s`);
}
const mf = ["mp3", "m4a", "wav"].map((e) => path.join(DIR, "music." + e)).find((f) => fs.existsSync(f)), au = mix(T, voice, S.music === false ? null : mf ? pcm(mf) : undefined), raw = path.join(OUT, "parts/mix.f32"); fs.writeFileSync(raw, Buffer.from(au.buffer, au.byteOffset, au.byteLength));
const inp = ["-f", "f32le", "-ar", String(SR), "-ac", "1", "-i", raw], lufs = (af) => +/I:\s+(-?[\d.]+) LUFS/.exec(String(run([...inp, "-af", af + "ebur128", "-f", "null", "-"]).stderr).split("Summary:").pop())?.[1] || -30; let gain = -13.6 - lufs(""); const base = gain; for (let k = 0; k < 4; k++) { const l = lufs(`volume=${gain}dB,alimiter=limit=0.79:level=false,`); if (Math.abs(-13.6 - l) < 0.4 || gain >= base + 7) break; gain = Math.min(base + 7, gain - 13.6 - l); }
fs.writeFileSync(path.join(OUT, "parts/list.txt"), Array.from({ length: parts }, (_, i) => `file 'p${String(i).padStart(3, "0")}.mp4'`).join("\n")); const V1 = path.join(OUT, "video.mp4");
run(["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(OUT, "parts/list.txt"), ...inp, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", `volume=${gain}dB,alimiter=limit=0.79:level=false`, "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-shortest", "-movflags", "+faststart", V1]);
console.log(`DONE ${V1}: ${secs} s, ${(fs.statSync(V1).size / 1e6).toFixed(1)} MB`);
