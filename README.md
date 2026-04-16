# 🚀 LinguaSync

**LinguaSync** is an AI-powered Chrome Extension that enables **real-time translation of video subtitles and speech** across platforms like YouTube.
It is designed to break language barriers by converting spoken content into the user's preferred language—both as **subtitles and audio output**.

---

## 🎯 Problem Statement

Most online video content is available in limited languages, making it difficult for users to:

- Understand foreign-language videos
- Learn from global content
- Consume educational material without language barriers

LinguaSync solves this by providing **instant translation while the video is playing**.

---

---

## 💡 Why LinguaSync?

Unlike traditional subtitle tools, LinguaSync aims to:

- Translate content in real-time
- Provide both text and audio output
- Work across platforms (future vision)

This project demonstrates real-world engineering challenges like:

- Async data handling
- Real-time UI rendering
- Audio processing
- Performance optimization

---

## ✨ Current Features (Phase 1 & Phase 2)

### 🎬 Subtitle Translation

- Real-time subtitle extraction from YouTube
- Instant translation using lightweight APIs
- Smooth, modern overlay UI (Netflix-style experience)

### 🎧 Audio Translation (Experimental)

- Converts spoken English → translated voice output (e.g., Hindi)
- Uses browser speech recognition + text-to-speech
- Provides near real-time listening experience

### 🎨 Modern UI/UX

- Minimal SaaS-style popup interface
- Neon + glassmorphism subtitle design
- Smooth animations and transitions

### ⚡ Performance Optimizations

- Smart caching to reduce API calls
- Debouncing for stable subtitle detection
- Async handling to avoid lag and flicker

---

## 🧠 Tech Stack

- **Frontend:** JavaScript, HTML, CSS
- **Platform:** Chrome Extension APIs
- **Speech Recognition:** Web Speech API
- **Translation:** Google Translate (unofficial endpoint for MVP)
- **Text-to-Speech:** SpeechSynthesis API

---

## 🏗️ Architecture Overview

```
Video → Captions → Extract Text → Translate → Display Overlay
                             ↓
                        Text-to-Speech → Audio Output
```

---

## 📦 Project Structure

```
linguasync/
│
├── extension/
│   ├── manifest.json
│   ├── content.js
│   ├── popup.html
│   ├── popup.js
│   ├── styles.css
│
├── assets/
├── README.md
└── package.json
```

---

## ⚙️ Setup Instructions

1. Clone the repository:

   ```
   git clone https://github.com/your-username/linguasync.git
   ```

2. Open Chrome and go to:

   ```
   chrome://extensions/
   ```

3. Enable **Developer Mode**

4. Click **Load Unpacked** and select the `extension` folder

5. Open YouTube, enable captions, and start LinguaSync 🎉

---

## 🚧 Current Limitations

- Audio translation uses microphone input (not direct system audio)
- Slight delay due to API/network latency
- Google Translate endpoint is unofficial (for MVP only)

---

## 🔮 Future Roadmap

### 🔊 Phase 3: Advanced Audio Translation

- Direct system audio capture (no mic dependency)
- Real-time voice cloning / natural AI voice
- Multi-speaker recognition

### 🤖 Phase 4: AI Enhancements

- Context-aware translation (better accuracy)
- Emotion & tone detection
- Smart subtitle timing sync

### 🌍 Phase 5: Multi-Platform Support

- Netflix, Prime Video support
- Any video player compatibility
- Mobile app version

### ☁️ Phase 6: SaaS Platform

- User accounts & preferences
- Saved translations & history
- Cloud-based translation engine (secure APIs)

---

## 💡 Vision

LinguaSync aims to become a **universal real-time language layer for digital content**, enabling users to consume any video in their native language effortlessly.

---

## 👨‍💻 Author

Developed by **Amit Kumar**
Full Stack Developer | AI Enthusiast

---

## ⭐ Support

If you like this project:

- ⭐ Star the repository
- 🍴 Fork it
- 🧠 Contribute ideas

---

> “Breaking language barriers, one video at a time.”
