# Forge Studio — AI Video & Lipsync Pipeline
**Built on:** Anil-matcha/Open-Generative-AI (MIT)
**Managed by:** Forge Studio (@forgestudio.agency)
**Stack:** Next.js 14 · Muapi.ai · Zapier Automation

---

## 1. BYOK: The Only Key You Need

This repo uses a single-API architecture. NOT Fal.ai. NOT Replicate. NOT HuggingFace.
All 200+ models are proxied through one gateway: Muapi.ai.

| Credential | Where | How Used |
|---|---|---|
| MUAPI_API_KEY | muapi.ai -> Dashboard -> API Keys | Sent via x-api-key header to api.muapi.ai. Stored in browser localStorage. One key powers ALL image, video, and lipsync generation. |

No other API keys required for cloud mode.

### Optional: Local Mode (Zero API Cost)
- sd.cpp (bundled) — runs SD1.5/SDXL/Z-Image on Metal/CUDA/ROCm. No key needed.
- Wan2GP (self-hosted server) — video models (Wan 2.2, Hunyuan, LTX). Requires CUDA GPU.

---

## 2. Lipsync Models (9 Total)

### Portrait Image + Audio -> Talking Video
| Model | Endpoint | Resolutions |
|---|---|---|
| Infinite Talk | infinitetalk-image-to-video | 480p, 720p |
| Wan 2.2 Speech to Video | wan2.2-speech-to-video | 480p, 720p |
| LTX 2.3 Lipsync | ltx-2.3-lipsync | 480p, 720p, 1080p |
| LTX 2 19B Lipsync | ltx-2-19b-lipsync | 480p, 720p, 1080p |

### Video + Audio -> Lipsync Video
| Model | Endpoint |
|---|---|
| Sync Lipsync | sync-lipsync |
| LatentSync | latentsync-video |
| Creatify Lipsync | creatify-lipsync |
| Veed Lipsync | veed-lipsync |
| Infinite Talk V2V | infinitetalk-video-to-video |

### API Pattern (Submit -> Poll)
```
POST https://api.muapi.ai/api/v1/{endpoint}
Headers: { x-api-key: MUAPI_KEY }
Body: { image_url: "...", audio_url: "..." }
-> Returns: { request_id }

GET https://api.muapi.ai/api/v1/predictions/{request_id}/result
-> Poll until status = completed | result video in outputs[0]
```

---

## 3. Zapier Automation Schematic

```
[TRIGGER: Google Sheets row / Webhook / Gmail attachment]
        |
[1] Upload portrait -> POST /api/v1/upload_file -> image_url
[2] Upload audio   -> POST /api/v1/upload_file -> audio_url
        |
[3] Submit lipsync -> POST /api/v1/ltx-2.3-lipsync
    Body: { image_url, audio_url, resolution: "720p" }
    -> Returns: request_id
        |
[4] Poll result -> GET /predictions/{request_id}/result (30s delay loop)
    -> Returns: video_url
        |
[5] DISTRIBUTE:
    -> Pinterest: Post video pin
    -> Gmail: Send client delivery email
    -> Google Sheets: Write video_url to output column
    -> Instagram: Publish as Reel
```

### Connected Zapier Apps
| App | Action | Forge Studio Use |
|---|---|---|
| Google Sheets | New/Updated Row | Job trigger + output logging |
| Gmail | Create Draft | Client delivery |
| Pinterest | Create Pin | Content distribution |
| Instagram for Business | Create Post | Organic reach |
| Webflow | Update CMS Item | Portfolio showcase |
| GitHub | Create/Update File | Config versioning |
| Apify | Run Actor | Lead scraping for agency |

---

## 4. Local Setup

```bash
git clone --recurse-submodules https://github.com/Anil-matcha/Open-Generative-AI.git
cd Open-Generative-AI
npm run setup
npm run dev  # http://localhost:3000
```

```env
# .env.local
MUAPI_API_KEY=your_key_here
```

---

## 5. Forge Studio Revenue Model

Agency: AI talking-head videos as a 2,000-5,000 INR/video add-on for Jaipur clients.
Cost per video via Muapi: ~$0.10-0.50. Margins: 90%+.

Digital Product: AI Avatar Video Kit on Gumroad — upsell to existing PDF bundle buyers.
Funnel: Pinterest -> Gumroad -> Muapi-powered demo.

---
*Maintained by Forge Studio via GitHub + Zapier MCP automation.*