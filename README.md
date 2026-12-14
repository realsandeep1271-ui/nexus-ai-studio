# 🤖 NexusAI — Next-Gen SaaS Content & Media Studio

![NexusAI Banner](https://img.shields.io/badge/NexusAI-v4.5_Pro-6366F1?style=for-the-badge&logo=openai&logoColor=white)
![Build Status](https://img.shields.io/badge/Build-Passing-10B981?style=for-the-badge)
![UI Aesthetics](https://img.shields.io/badge/Design-Neon_Glassmorphism-EC4899?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-06B6D4?style=for-the-badge)

**NexusAI** is a state-of-the-art AI content generation and SaaS studio built for content creators, software engineers, and digital marketers. It combines multi-modal AI generation tools—including text drafting, 8K art rendering, multi-language code generation, usage analytics, and subscription billing—into a unified, ultra-responsive dark neon-glassmorphism web application.

---

## ✨ Key Features & Capabilities

### 1. 📝 **AI Text & Script Studio**
* **Preset Library**: Blog Posts, Social Media Captions, Email Campaigns, YouTube Scripts, Product Descriptions.
* **AI Model Selection**: Switch between **Nexus GPT-4o** and **Claude 3.5 Sonnet**.
* **Style & Tone Customization**: Professional, Casual, Persuasive, Witty, or Academic.
* **Live Streaming Output**: Displays word counts, estimated read times, and provides one-click `.md` export and clipboard copying.

### 2. 🎨 **AI Image Generator Studio**
* **Text-to-Artwork Engine**: Render hyper-realistic, 8K digital art from prompt descriptions.
* **Style Presets**: Cyberpunk, Cinematic, 3D Octane Render, Anime Art, Oil Painting, and Minimalist Vector.
* **Aspect Ratios**: 1:1 Square, 16:9 Landscape, 9:16 Story, and 4:3 Standard.
* **Image Inspect Modal**: Inspect generated seeds, model details, aspect ratios, and simulate 4K image downloads.

### 3. 💻 **AI Code Assistant**
* **Multi-Language Support**: React / JSX, JavaScript, Python 3.12, HTML5/CSS3, SQL, and TypeScript.
* **Task Goals**: Component Generation, Refactoring & Optimization, and Logic Explainer.
* **Syntax Highlighting**: Dark-theme syntax block with one-click code copy.

### 4. 📊 **Usage Analytics & Credit Engine**
* **Token Tracking**: Real-time credit deduction meter (e.g. 8,450 / 10,000 monthly credits).
* **Visual Usage Charts**: Canvas API-powered token activity breakdown across text, image, and code tools.

### 5. 💎 **Subscription & Billing UI**
* **Tiered Pricing**: Free Starter ($0), Pro Creator ($29/mo), and Enterprise Team ($99/mo).
* **Monthly / Annual Switch**: Interactive toggle with an automatic 20% discount calculator.

---

## 🛠️ Technology Stack

* **Core**: HTML5 Semantic Markup, Modular JavaScript (ES6+).
* **Styling**: Vanilla CSS3 (Custom Properties, Glassmorphism Backdrop Blurs, Glowing Accent Tokens).
* **Icons & Fonts**: FontAwesome 6.5, Google Fonts (*Outfit*, *Inter*, *Fira Code*).
* **Graphics Engine**: HTML5 Canvas API.

---

## 🚀 How to Run Locally

You can launch NexusAI instantly using any standard web server or opening `index.html` directly in your browser.

### Option 1: Using Python HTTP Server
```bash
# Navigate to the project directory
cd nexus-ai

# Start a local web server on port 8000
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.

### Option 2: Using Node / npx
```bash
# Serve the folder instantly
npx serve .
```

---

### Option 3: Full-stack mode (auth, credits, history)

The Express backend issues JWTs, meters credits and persists generation history in SQLite.

```bash
npm ci
cp .env.example .env     # set JWT_SECRET and OPENAI_API_KEY
npm start                # http://localhost:5000
```

The schema is created automatically on first start. `server/nexus_database.sqlite` is local-only and gitignored.

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Create an account (bcrypt password hash) |
| `POST` | `/api/auth/login` | Exchange credentials for a JWT |
| `GET` | `/api/auth/me` | Current user + remaining credits |
| `POST` | `/api/ai/text` · `/api/ai/image` · `/api/ai/code` | Generate content |
| `GET` | `/api/history` | Authenticated generation history |
| `GET` | `/api/health` | Liveness probe |

---

## 🐙 Step-by-Step GitHub Upload Guide

Follow these commands to push this project directly to your GitHub account:

### 1. Initialize Git in the project folder
```bash
# Initialize a new git repository
git init

# Set the default branch name to main
git branch -M main

# Add all project files
git add .

# Commit your changes
git commit -m "Feat: Initial release of NexusAI SaaS Content Studio"
```

### 2. Create a new repository on GitHub
1. Go to [GitHub New Repository](https://github.com/new).
2. Name your repository: `nexus-ai-studio`.
3. Keep it **Public** (or Private) and **do not** check "Initialize with a README".
4. Copy the repository URL (e.g., `https://github.com/YOUR-USERNAME/nexus-ai-studio.git`).

### 3. Link Remote & Push Code
```bash
# Replace YOUR-USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR-USERNAME/nexus-ai-studio.git

# Push code to GitHub
git push -u origin main
```

---

## 📄 License
This project is open-source under the [MIT License](LICENSE).
