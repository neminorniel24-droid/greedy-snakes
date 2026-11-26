<p align="center">
  <img src="assets/banner.svg" alt="Greedy Snakes animated banner" width="100%">
</p>

<p align="center">
  <a href="https://greedy-snakes.onrender.com"><img src="https://img.shields.io/badge/▶_PLAY_NOW-live_on_Render-46e3b7?style=for-the-badge" alt="Play now"></a>
  <img src="https://img.shields.io/badge/players-up_to_10_per_room-ffd23f?style=for-the-badge" alt="10 players">
  <img src="https://img.shields.io/badge/skins-100-ff5ea8?style=for-the-badge" alt="100 skins">
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-5fa04e?logo=nodedotjs&logoColor=white" alt="Node 18+">
  <img src="https://img.shields.io/badge/WebSockets-realtime-4cc9f0" alt="WebSockets">
  <img src="https://img.shields.io/badge/PWA-installable-7b5cff" alt="PWA">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen" alt="PRs welcome">
</p>

<p align="center"><b>A glowing, noisy, food-loving multiplayer snake game.<br>Grab a room code, invite your friends, and see who gets greediest.</b></p>

<img src="assets/divider.svg" width="100%" alt="">

## 🎮 What is Greedy Snakes?

Greedy Snakes is a free multiplayer browser game in the spirit of classic "eat to grow" snake arenas. You steer a glowing snake around a huge arena, eat real foods (🍌 🍕 🍔 🍩), grow longer and wider, and try to trap other snakes into hitting your body. Hit someone else, or the wall, and you burst into a pile of glowing fruit for everyone to eat.

Friends join the same **room code** and meet in a **lobby** where every snake stands up and waves hello before the match starts.

<img src="assets/divider.svg" width="100%" alt="">

## ✨ Features

| | |
|---|---|
| 🌍 **Multiplayer rooms** | Up to **10 players** per room, joined with a simple room code |
| 🏠 **Animated lobby** | Colourful lobby with standing snakes, names and live status |
| 🐍 **100 unique skins** | 10 patterns × 10 palettes, with funny names like *Spicy Pickle* and *Candy Goblin*. Rainbow, fire, galaxy and neon skins animate |
| 🍕 **Real foods** | 🍎 🍓 🍇 🍌 🍩 🍪 🍉 🍔 🍕 🍗, all glowing. Bigger foods give more growth |
| ⚡ **Power-ups** | 🧲 Magnet (rare), ⚡ Turbo, 🛡️ Shield |
| 🚀 **Glowing boost** | Hold **Shift**: a bright wave of light runs along your whole body |
| 💀 **Glowing loot** | A dead snake explodes into big pulsing fruit in its own colour |
| 🗺️ **Big arena + minimap** | Wide open map with a live minimap |
| 🖼️ **5 backgrounds** | Neon Night, Candy Land, Jungle, Lava, Deep Sea |
| 🔊 **Funny sounds** | Synthesised "duk duk" eating pops, boings and a sad "wah-wah-waah" |
| 🏆 **Live leaderboard** | Top 8 players right on screen |
| 🔁 **Instant retry** | Die, then play again in the same room or exit to the lobby |
| 📲 **Installable** | Works as an app on phones and desktops (PWA) |
| 🤖 **Bots when alone** | Practice solo; bots leave when real players arrive |

<img src="assets/divider.svg" width="100%" alt="">

## 🕹️ How to play

| Action | Desktop | Phone |
|---|---|---|
| Steer | Move the mouse | Drag your finger |
| Boost (burns length) | Hold **Shift**, **Space** or mouse button | Hold the 🚀 button |
| Mute sounds | 🔊 button (top right) | 🔊 button |

**Rules**
1. Eat food to grow longer and wider.
2. If your head touches another snake, you die. If two heads meet, both die.
3. The red border is deadly.
4. Boosting is fast but burns your length.
5. Dead snakes turn into glowing fruit. Eat it fast.

**Power-ups**

| Item | Effect | Rarity |
|---|---|---|
| 🧲 Magnet | Pulls nearby food to you for 8 seconds | Rare |
| ⚡ Turbo | Free boost for 8 seconds | Uncommon |
| 🛡️ Shield | Survives one crash | Uncommon |

<img src="assets/divider.svg" width="100%" alt="">

## 🚀 Run it on your own computer

You need [Node.js 18+](https://nodejs.org). On Windows, using **WSL** (Ubuntu) works great.

```bash
git clone https://github.com/neminorniel24-droid/greedy-snakes.git
cd greedy-snakes
npm install
npm start
```

Open **http://localhost:3000** and play.

### Play with friends from your own PC (ngrok)

```bash
# terminal 1
npm start
# terminal 2
ngrok http 3000
```

Send the `https://….ngrok-free.app` link to your friends. Everyone enters the same room code.

<details>
<summary><b>🪟 Using WSL on Windows? Click for tips</b></summary>

- Open the Ubuntu app, then run the commands above inside your project folder.
- Always run `pwd` before `git add .` and make sure you are inside the project folder, not your home folder.
- If the port is busy, run `pkill node`, or start on another port with `PORT=3001 npm start`.
</details>

<img src="assets/divider.svg" width="100%" alt="">

## ☁️ Deploy it online (Render)

1. Push this repo to GitHub.
2. On [render.com](https://render.com) choose **New + → Web Service** and connect the repo.
3. Use these settings:

| Setting | Value |
|---|---|
| Runtime | Node |
| Build command | `npm install` |
| Start command | `npm start` |
| Instance | Free (sleeps when idle) or paid (always on) |

4. Open the link Render gives you. Every `git push` to `main` redeploys automatically.

> 💡 The server reads the `PORT` variable and serves a `/healthz` check page, so it works on Render, Railway and Fly.io without changes.

<img src="assets/divider.svg" width="100%" alt="">

## 🧩 How it works

```mermaid
flowchart LR
  A[Player browser] -- WebSocket --> S[Node server]
  B[Friend browser] -- WebSocket --> S
  S -- relays position, length, eaten food --> A
  S -- relays position, length, eaten food --> B
  S -. remembers eaten food .-> M[(Room memory)]
```

- The **server** is a small relay. It groups players by room code and forwards updates.
- Each player's browser runs the game and sends only **head position, direction and length** about 20 times a second.
- Every screen rebuilds other snakes' bodies from that data, so everyone sees the **same length** for each snake.
- Food positions come from a **shared seed** based on the room code, so all players see the same food. Eaten food is announced to the room.

### Project structure

```
greedy-snakes/
├── server.js                 # HTTP + WebSocket relay server
├── package.json
├── assets/
│   ├── banner.svg            # animated README banner
│   └── divider.svg           # animated README divider
└── public/
    ├── index.html            # the whole game (canvas + UI + sounds)
    ├── manifest.webmanifest  # app install info
    ├── sw.js                 # service worker (installable app)
    └── icon-192.png, icon-512.png
```

### Known limits

- Each player's browser decides its own crashes, so a determined cheater could cheat. Fine for friends, but a public game needs a server-controlled version (see roadmap).
- Rooms live in server memory and disappear on restart.
- On the free Render plan the server sleeps when idle, so the first visit can take about a minute.

<img src="assets/divider.svg" width="100%" alt="">

## 🤝 Join the team

We want builders, artists, testers and sound nerds. You do not need to be an expert.

### Roles we need

| Role | What you would do |
|---|---|
| 🎮 **Gameplay** | Collisions, speed, balance, new power-ups, game modes |
| 🎨 **Art and skins** | New skin patterns, backgrounds, icons, lobby visuals |
| 🔊 **Sound** | Funnier sounds, music, volume balance |
| 🛠️ **Backend** | Server-controlled gameplay, public rooms, accounts |
| 📱 **Mobile** | Touch controls, performance on phones, app-store packaging |
| 🧪 **QA** | Break things, report bugs, test with many players |
| ✍️ **Docs and community** | Guides, translations, Discord, social posts |

### How to get in

1. ⭐ **Star** this repo and **play** the game with some friends.
2. 💬 Open an [issue](https://github.com/neminorniel24-droid/greedy-snakes/issues/new) titled **"I want to join: your role"**. Tell us what you can do and how many hours a week you have.
3. 📨 The owner replies and can invite you as a **collaborator**. Or just start contributing with a pull request right away.

### Your first contribution

```bash
# 1. Fork the repo on GitHub, then clone YOUR fork
git clone https://github.com/YOUR-USERNAME/greedy-snakes.git
cd greedy-snakes
npm install

# 2. Make a branch for your work
git checkout -b feature/my-idea

# 3. Run the game and make your change
npm start        # http://localhost:3000

# 4. Commit and push
git add .
git commit -m "feat: add banana-shaped skin"
git push -u origin feature/my-idea
```

Then open a **Pull Request** on GitHub and describe what you changed (screenshots or a short clip help a lot).

### Branch and commit names

| Type | Branch example | Commit example |
|---|---|---|
| New feature | `feature/team-mode` | `feat: add team mode` |
| Bug fix | `fix/crash-detection` | `fix: head-on crashes` |
| Art / sound | `art/new-skins` | `art: add 10 skins` |
| Docs | `docs/readme` | `docs: update install steps` |

### Before you open a pull request

- [ ] The game starts with `npm start` and plays without errors in the browser console
- [ ] You tested with **two browser tabs** in the same room (multiplayer matters most)
- [ ] You tried a **phone-size** window if you touched the UI
- [ ] You did not commit `node_modules` or secrets such as tokens
- [ ] Your pull request explains what changed and why

### Good first ideas

- 🎨 Add new skin patterns or backgrounds
- 🔊 Create new sound effects (they are synthesised in `snd()` in `public/index.html`)
- 🍔 Add new foods or a new power-up
- 🌐 Add translations for the menu text
- 🐛 Report a bug with steps to repeat it

<img src="assets/divider.svg" width="100%" alt="">

## 🗺️ Roadmap

- [x] Multiplayer rooms (up to 10 players)
- [x] 100 skins, 5 backgrounds, funny sounds
- [x] Installable app (PWA) and online hosting
- [ ] Server-controlled gameplay (anti-cheat)
- [ ] **Quick Play**: join a public room without a code
- [ ] Team mode and capture-the-food modes
- [ ] Player accounts and global leaderboard
- [ ] Skin shop with unlockable skins
- [ ] Google Play and App Store packages
- [ ] Music and more sound packs

<img src="assets/divider.svg" width="100%" alt="">

## 👥 Team

| | Name | Role |
|---|---|---|
| 🐍 | [@neminorniel24-droid](https://github.com/neminorniel24-droid) | Creator and maintainer |
| 🫵 | **You?** | [Open an issue](https://github.com/neminorniel24-droid/greedy-snakes/issues/new) and say hi |

## 📬 Contact and support

- Found a bug? [Open an issue](https://github.com/neminorniel24-droid/greedy-snakes/issues/new)
- Have an idea? Open an issue titled **"Idea: …"**
- Want to chat? Add your Discord or email link here

<p align="center">
  <img src="assets/divider.svg" width="100%" alt="">
  <b>Made with 🍕 and a lot of hissing.</b><br>
  If you like the game, drop a ⭐ and send it to a friend.
</p>
