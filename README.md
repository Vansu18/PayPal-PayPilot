# PayPilot — Intelligent Agentic Commerce Platform

> *"Your money. Your rules. Your AI."*

Built for the **PayPal AI Hackathon 2026**. PayPilot is an autonomous, policy-governed agentic commerce platform that bridges Google Gemini generative intelligence with the real PayPal Orders REST API (v2 Sandbox).

---

## What Problem Does PayPilot Solve?

Traditional online checkout is passive: buyers manually search disjointed catalogs, decipher technical specifications, guess whether prices represent fair value, and easily violate team or personal spending limits.

**PayPilot flips the paradigm:**
1. **Autonomous Sourcing**: Buyers prompt in natural language (e.g. *"Find me an ergonomic chair under $500 for lower-back fatigue"*).
2. **Value Scoring & Comparison**: PayPilot extracts requirements, searches the verified catalog, scores price-to-performance (1-100), and provides side-by-side trade-off evaluations.
3. **Purchase Intelligence Engine**: Deterministic policy guardrails enforce maximum single-item limits, category budget caps, and spend velocity thresholds.
4. **Mandatory Explicit Human Approval**: Zero automated funds capture. Before any transaction touches the payment rails, the buyer must review the AI audit summary and explicitly authorize capture.
5. **Real PayPal Orders v2 Sandbox Capture**: The Node.js/Express backend initiates order creation with PayPal Sandbox and executes authorized server-side payment capture.
6. **Immutable Cryptographic Audit Trail**: Every completed transaction generates a verifiable receipt logging the PayPal Capture ID, risk score, and policy justification.

---

## System Architecture

```
                    ┌────────────────────────────────────────┐
                    │      React 18 + Vite + Tailwind        │
                    │   Fintech Dark Glassmorphic Frontend   │
                    └───────────────────┬────────────────────┘
                                        │
                         REST API Calls (/api/*)
                                        │
                                        ▼
                    ┌────────────────────────────────────────┐
                    │     Node.js + Express + TypeScript     │
                    │          PayPilot Core Server          │
                    └───┬────────────────┬───────────────┬───┘
                        │                │               │
       OAuth 2.0 & Orders REST API       │         Structured JSON
                        │                │               │
                        ▼                ▼               ▼
           ┌──────────────────────┐ ┌────────┐ ┌───────────────────┐
           │ PayPal Sandbox v2    │ │ Rules  │ │ Google Gemini     │
           │ api-m.sandbox.paypal │ │ Engine │ │ 1.5 / 2.0 Flash   │
           └──────────────────────┘ └────────┘ └───────────────────┘
```

---

## Core Features

- **Fintech UI/UX**: Dark obsidian aesthetic, emerald accents, Lucide icons, glassmorphism cards, zero generic emoji interfaces.
- **Natural-Language Shopping Assistant**: Gemini-backed conversational agent with follow-up prompt chips and real-time cart staging.
- **Verified Product Catalog**: 16 curated high-value productivity items with ratings, specs, and stock tracking.
- **AI Comparison Studio**: Side-by-side specification matrix with Best Overall, Best Value, and Best Performance verdicts.
- **Purchase Intelligence Engine**: Live monthly budget meters, category ceilings, and an interactive policy impact simulator.
- **Approval Gate**: Clear approval confirmation checkbox before unlocking PayPal payment buttons.
- **Real PayPal Orders REST Sandbox Integration**:
  - `POST /api/paypal/create-order` creates order via PayPal `v2/checkout/orders`.
  - `POST /api/paypal/capture-order` captures authorized funds via PayPal `v2/checkout/orders/{id}/capture`.
  - Interactive Demo Sandbox fallback when credentials are not yet configured.
- **Receipts & Audit Trail**: Printable formal invoice containing PayPal Capture IDs and AI compliance justification.

---

## Quick Start on Windows

### Prerequisites
- Node.js (v18+ or v24+)
- Git

### 1. Clone & Install Dependencies
Open PowerShell in the project directory:

```powershell
# Install root, server, and client packages
npm.cmd run install:all
```

### 2. Configure Environment Variables
Copy `.env.example` to `server/.env`:

```powershell
copy .env.example server\.env
```

Open `server/.env` and optionally set your credentials:

```env
PORT=5000
PAYPAL_API_BASE=https://api-m.sandbox.paypal.com
PAYPAL_CLIENT_ID=your_paypal_sandbox_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_sandbox_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
```

*(Note: PayPilot includes an intelligent autonomous fallback engine. If you do not yet have PayPal or Gemini credentials, the platform runs in full Demo Sandbox mode out of the box).*

### 3. Run Development Servers
```powershell
# Starts backend (port 5000) and frontend (port 3000) concurrently
npm.cmd run dev
```

Open your browser to:
- **Web App**: `http://localhost:3000`
- **API Health**: `http://localhost:5000/api/health`

### 4. Build for Production
```powershell
npm.cmd run build
```
This compiles TypeScript for both `server/` and `client/` and creates optimized production bundles in `client/dist/`.

---

## Obtaining Credentials

### PayPal Sandbox API Credentials
1. Visit the [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/).
2. Log in with your PayPal account.
3. Under **Apps & Credentials**, toggle to **Sandbox**.
4. Click **Create App** (or use the *Default Application*).
5. Copy your **Client ID** and **Secret Key**.
6. Paste them into `server/.env` as `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET`.

### Google Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Click **Create API key**.
3. Copy the generated key.
4. Paste it into `server/.env` as `GEMINI_API_KEY`.

---

## Render Deployment Instructions

PayPilot is architected to deploy as a single unified service on Render:

1. Push this repository to GitHub.
2. In [Render Dashboard](https://dashboard.render.com), select **New > Web Service**.
3. Connect your GitHub repository.
4. Configure service settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
5. Add Environment Variables in Render:
   - `NODE_ENV`: `production`
   - `PAYPAL_CLIENT_ID`: Your PayPal Sandbox Client ID
   - `PAYPAL_CLIENT_SECRET`: Your PayPal Sandbox Secret
   - `GEMINI_API_KEY`: Your Google Gemini API Key
6. Click **Deploy Web Service**. Render will build both client and server, then host the application with static assets served from `client/dist`.

---

## Project Structure

```
PayPal-PayPilot/
├── package.json              # Monorepo scripts (dev, build, start)
├── .env.example              # Template environment configuration
├── client/                   # Frontend React + TypeScript + Vite app
│   ├── src/
│   │   ├── components/       # UI modules (catalog, assistant, compare, rules, cart, receipts)
│   │   ├── context/          # Global application state (cart, rules, orders)
│   │   ├── services/         # Centralized API fetch layer
│   │   ├── types.ts          # Shared TypeScript models
│   │   ├── App.tsx           # Primary routing & view orchestration
│   │   └── main.tsx          # React application root
│   ├── tailwind.config.js    # Fintech obsidian & emerald design tokens
│   └── vite.config.ts        # Dev server proxy configuration
├── server/                   # Backend Express + TypeScript app
│   ├── src/
│   │   ├── data/             # Seeded catalog dataset (16 verified products)
│   │   ├── routes/           # Products, PayPal, AI, Rules, and Orders endpoints
│   │   ├── services/         # PayPal REST client, Gemini engine, Rules evaluator
│   │   └── index.ts          # Express server with static build serving
│   └── tsconfig.json         # Server TypeScript compilation settings
└── README.md
```

---

## License

Released under the [MIT License](LICENSE). Built for the PayPal AI Hackathon 2026.
