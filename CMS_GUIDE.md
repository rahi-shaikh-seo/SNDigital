# SN Digital — CMS, Analytics & Configuration Guide

## 1. Adding Verified Case Studies
Case studies are managed in [`src/content/case-studies.json`](src/content/case-studies.json) and loaded through [`src/lib/cms.ts`](src/lib/cms.ts).

Each case study object follows this schema:
```json
{
  "slug": "unique-url-slug",
  "title": "Case Study Title",
  "sector": "B2B & Professional Services",
  "engagementType": "Growth Strategy · Demand Generation",
  "verified": true,
  "statusLabel": "Verified Client Outcome",
  "published": true,
  "datePublished": "2026-12-01",
  "summary": "Brief executive summary.",
  "clientOverview": "Verified client context.",
  "businessChallenge": "Commercial challenge.",
  "strategicApproach": "How the SN Growth Framework was applied.",
  "execution": "What was built and activated.",
  "measurableOutcome": "Verified, audited client outcomes."
}
```
> **Brand Compliance:** Only set `"verified": true` and publish numeric outcomes after formal client audit sign-off.

## 2. Publishing Insights & Perspectives
Articles are managed in [`src/content/insights.json`](src/content/insights.json).
Supported categories:
- `Business growth`
- `Digital transformation`
- `Search and AI visibility`
- `Performance marketing`
- `Customer acquisition`
- `Brand strategy`

## 3. Headless CMS Integration
To connect Sanity, Contentful, or Strapi later, update the four data functions inside [`src/lib/cms.ts`](src/lib/cms.ts) without modifying any page components.

## 4. Social Links, Contact & Analytics
- **Social Links & Brand Config:** Edit `socialLinks` in [`src/config/site.ts`](src/config/site.ts).
- **Google Analytics / Tag Manager:** Set `NEXT_PUBLIC_GA_ID` and/or `NEXT_PUBLIC_GTM_ID` in `.env.local`.
- **Contact Form Forwarding:** Set `CONTACT_WEBHOOK_URL` in `.env.local` to forward qualified enquiries to your CRM, email, or Slack webhook.
