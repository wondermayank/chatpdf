<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=gradient&customColorList=6,12,20&text=Chat%20with%20PDF&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=A%20private%20AI%20that%20runs%20inside%20your%20browser&descAlignY=60&descSize=18" alt="Chat with PDF banner" width="100%" />

<img src="icon-512.png" alt="Chat with PDF logo" width="88" height="88" />

### Drop in a PDF. Ask it anything.

**A free study buddy for your documents. The AI runs on your own device with WebLLM, so your PDF is never uploaded.**
Chat, flashcards, mock tests, mind maps and cheat sheets, all from one file.

<br />

[![Use It Now](https://img.shields.io/badge/🚀_USE_IT_NOW-pdfchat.wondermayank.in-70A1FC?style=for-the-badge)](https://pdfchat.wondermayank.in/)
[![Free](https://img.shields.io/badge/100%25-FREE-2ea44f?style=for-the-badge)](https://pdfchat.wondermayank.in/)
[![Private](https://img.shields.io/badge/PRIVATE-NEVER_UPLOADED-0A84FF?style=for-the-badge)](#-privacy)
[![Offline](https://img.shields.io/badge/WORKS-OFFLINE-5A0FC8?style=for-the-badge)](#-features)

[![Website](https://img.shields.io/badge/🌐_WONDERMAYANK.IN-1f2937?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/✉️_CONTACT-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![GitHub](https://img.shields.io/badge/GITHUB-wondermayank-181717?style=for-the-badge&logo=github)](https://github.com/wondermayank)

<br />

[![Tech](https://skillicons.dev/icons?i=html,css,js)](#-built-with)

<br />

⭐ **If this helps you study, please star the repo!** ⭐

</div>

---

## 🧭 How it works

| Step | What happens |
| :-: | --- |
| 1️⃣ **Drop a PDF** | The text is read in your browser with pdf.js, page by page, so answers can point to page numbers |
| 2️⃣ **Pick a model** | A small AI model downloads once and runs on your own GPU. It starts downloading as soon as the page opens |
| 3️⃣ **Ask** | Your question is matched to the best passages of the PDF, and the AI answers from them |
| 4️⃣ **Study** | Turn the same PDF into flashcards, a mock test, a mind map or a cheat sheet |

```mermaid
flowchart LR
    A["Your PDF"] --> B["pdf.js reads text per page"]
    B --> C["Split into small overlapping chunks"]
    Q["Your question"] --> D["Pick the best 3 chunks"]
    C --> D
    D --> E["WebLLM model on your GPU"]
    E --> F["Streaming answer with page numbers"]
```

## ✨ Features

| | Feature | Details |
| :-: | --- | --- |
| 💬 | **Chat with your PDF** | Answers show page references (for example "Page 4, 7") and have a copy button |
| ⚡ | **Quick suggestions** | One tap for **Summarize**, **Key points** or **Explain simply** |
| 🃏 | **Flashcards** | Flip cards, mark "I know it" or "Review again". Known cards leave the deck |
| 📝 | **Mock Test** | Choose 5 or 10 questions and Easy, Medium or Hard. The app lists your weak topics at the end |
| 🧠 | **Mind Map** | A central topic with branches and points |
| 📄 | **Cheat Sheet** | Short, grouped key facts |
| 📤 | **Export** | Copy the text, or save as a PDF using your browser's print dialog, so every language renders |
| 🔥 | **Study streak** | A daily streak counts the days you studied |
| 🌍 | **14 answer languages** | English, Hindi, Spanish, French, German, Portuguese, Arabic, Bengali, Tamil, Telugu, Marathi, Gujarati, Urdu and Japanese |
| 🎨 | **Accent colour** | Pick the colour you like in Settings |
| 📱 | **Installable (PWA)** | Works on Android, iOS and desktop, and works offline after the first load |
| 🌊 | **Live streaming** | Answers, flashcards, questions and mind map branches appear as the model writes them |
| 💾 | **Continue later** | Your last PDF text and chat are saved in your browser |

## 🤖 Choose your model

| Mode | Model | Size | Best for |
| --- | --- | --- | --- |
| ⚡ **Fast** | SmolLM2-360M-Instruct | about 200 MB | Quickest download and answers, simpler replies |
| ⚖️ **Normal** (default) | Qwen2.5-0.5B-Instruct | about 400 MB | A good balance |
| 🧠 **Smarter** | Qwen2.5-1.5B-Instruct | about 1 GB | Best quality, and best for languages other than English. Slower to download |

While a model downloads, the app shows the megabytes loaded, total size, speed and time left. A cached model loads in seconds.

## 🔒 Privacy

- 🧠 The AI model runs **on your device** (WebLLM with WebGPU)
- 🚫 Your PDF is **never uploaded** to any server
- 💾 The last PDF text and chat are saved only in your browser (IndexedDB), and settings in localStorage. You can clear them in **Settings**
- 🌐 Only the model files are downloaded from a public model host, and your browser caches them

## 💻 Requirements and limits

| | Details |
| --- | --- |
| 🌐 **Browser** | A recent **Chrome or Edge** on desktop or Android with **WebGPU**. Safari depends on its version |
| 📄 **PDF type** | A PDF with **selectable text**. Scanned PDFs without a text layer are not supported (no OCR) |
| 🎯 **Accuracy** | Small local models can make mistakes, especially in languages other than English. Always check important facts using the page references |
| 📏 **Study tools** | Flashcards, tests, mind maps and cheat sheets use about the first 5,000 characters of the document. Chat answers use the best passages from the **whole** PDF |

## 🖥️ Run it locally

It is a single-page app with no build step.

```bash
git clone https://github.com/wondermayank/chatpdf.git
cd chatpdf
python3 -m http.server
```

Then open `http://localhost:8000` in Chrome or Edge. (WebGPU and the service worker need `localhost` or `https`, so do not open the file by double-clicking.)

## 🚀 Deploy

Upload the whole folder to any static host (Cloudflare Pages, GitHub Pages, Netlify or Vercel). Framework preset: **None**. Build command: *(empty)*. After you host it, replace `pdfchat.wondermayank.in` with your own domain in `index.html`, `manifest.json`, `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt`.

## 🗂️ Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: page, CSS and JavaScript |
| `sw.js` | Service worker, so the app shell and libraries work offline |
| `manifest.json` | Web App Manifest for installing the app |
| `icon-192.png`, `icon-512.png` | App icons |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` | Search engines and AI assistants |
| `LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE` | License files |

## 🧰 Built with

HTML, CSS and vanilla JavaScript in one page, **pdf.js** 3.11.174, **@mlc-ai/web-llm** 0.2.79, IndexedDB, a service worker and a web app manifest. Design: light neumorphism with a blue accent.

## ❓ FAQ

<details>
<summary><b>Is my PDF uploaded anywhere?</b></summary>

No. It is processed in your browser, and the AI model runs on your own device.

</details>

<details>
<summary><b>Does it work offline?</b></summary>

Yes, after the first visit and the first model download.

</details>

<details>
<summary><b>Why is the first load slow?</b></summary>

The AI model has to download once. The Fast model is about 200 MB. It is cached afterwards.

</details>

<details>
<summary><b>Why does it say my PDF has no text?</b></summary>

Your PDF is probably a scan, which is only a picture. This app reads real text and has no OCR.

</details>

<details>
<summary><b>How do I save my flashcards?</b></summary>

Open Flashcards, then tap **PDF** (Save as PDF) or **Copy**.

</details>

## 📜 License and credit

The **code** is dual-licensed. You can use it under either of:

- [MIT License](LICENSE-MIT)
- [Apache License 2.0](LICENSE-APACHE)

at your option. Both let you use, modify and share the code, but you **must keep the copyright notice and license** in every copy. If you pick Apache-2.0, you must also keep the [NOTICE](NOTICE) file.

| Component | License |
| --- | --- |
| pdf.js | Apache-2.0 |
| WebLLM (`@mlc-ai/web-llm`) | Apache-2.0 |
| SmolLM2, Qwen2.5-0.5B and Qwen2.5-1.5B models | Apache-2.0 |

The libraries and models keep **their own licenses**. The models are downloaded when you use the app and are not stored in this repo.

If you use or fork this project, please give credit:

> Based on [Chat with PDF](https://github.com/wondermayank/chatpdf) by [Wondermayank](https://wondermayank.in/)

## 📬 Contact

[![Website](https://img.shields.io/badge/WEBSITE-wondermayank.in-70A1FC?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/CONTACT-wondermayank.in/contact-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![Instagram](https://img.shields.io/badge/INSTAGRAM-wondermayank-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/wondermayank)
[![YouTube](https://img.shields.io/badge/YOUTUBE-@wondermayank-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@wondermayank)
[![Telegram](https://img.shields.io/badge/TELEGRAM-wondermayank-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/wondermayank)

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=110&color=gradient&customColorList=6,12,20&section=footer" alt="" width="100%" />

Made with ❤️ in India by **[Wondermayank](https://wondermayank.in/)**

</div>
