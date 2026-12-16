# Dhanusha Baskaran: Portfolio

Static site (HTML, CSS, JS). No build step.

## Run locally
Open `index.html`, or run `python3 -m http.server` in this folder and visit http://localhost:8000

## Before you publish
1. Copy `profile_photo.png` from your old Portfolio repo into `assets/`.
2. Copy your CV into `assets/` and name it `Dhanusha.pdf`.
3. Edit `js/data.js`: set your **email** and **LinkedIn**, and check the **TruthRAG** description.
   The website and the AI assistant both read this one file, so the assistant stays in sync.

## Deploy on GitHub Pages
Replace the files in your `Portfolio` repo with these, commit, and push. Your link stays https://dhanusha1909.github.io/Portfolio/

## The AI assistant ("Dhanusha")
Works in the browser with no API key: it retrieves the best-matching answer from `data.js` (TF-IDF + cosine similarity).
To upgrade it to a real LLM, host a small backend that calls an LLM with your secret key, then set
`assistantApi: "https://your-backend/ask"` in `data.js`. It receives `{question, context}` and should return `{answer}`.
Never put an API key in these front-end files.
