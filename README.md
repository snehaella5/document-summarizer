# Document Summarization Service (LLM-based)

This project is a simple document summarization service built as part of a technical exercise for Worko.  
It demonstrates how to design and implement an LLM-powered backend with a clean interface, input validation, and graceful error handling.

---

## Features

- Accepts document text via a web interface
- Supports multiple summarization styles:
  - Brief
  - Detailed
  - Bullet points
- Uses a cloud LLM (Groq API) with automatic fallback to a local LLM (Ollama)
- Handles invalid input and API failures gracefully
- Simple, minimal Next.js web interface

---

## Tech Stack

- **Frontend**: Next.js (App Router)
- **Backend**: Next.js API Routes
- **LLMs**:
  - Groq API (cloud)
  - Ollama (local fallback)
- **Language**: TypeScript

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd document-summarizer/nextjs-app
2. Install dependencies
npm install

3. Configure environment variables

Create a file named .env.local inside nextjs-app:

GROQ_API_KEY=your_groq_api_key_here


If the Groq API is unavailable, the system automatically falls back to Ollama.

4. (Optional) Set up Ollama

Install Ollama and pull the model:

ollama pull phi3


Make sure Ollama is running in the background.

5. Run the application
npm run dev


Open:

http://localhost:3000

Usage

Paste or upload document text

Select a summarization style

Click Summarize

View the generated summary

Design Decisions

LLM Abstraction: The backend is designed to switch between cloud and local models without changing frontend code.

Fallback Strategy: If the Groq API fails, Ollama is used automatically.

Validation: Short or empty inputs are rejected early to save compute.

Simplicity: The UI and API are intentionally minimal to focus on correctness and clarity.

## Application Preview

### Home Page
![Home Page](https://raw.githubusercontent.com/snehaella5/document-summarizer/main/assets/screenshots/home.jpeg)

### Generated Summary
![Summary Output](https://raw.githubusercontent.com/snehaella5/document-summarizer/main/assets/screenshots/summary.jpeg)

## 🎥 Demo Video

[▶️ Click here to watch the demo video](assets/demo/Video%20Project%203.mp4)

Future Improvements

File upload (PDF, DOCX)

Streaming responses

Better evaluation metrics

Authentication and rate limiting

