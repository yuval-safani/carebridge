---
name: "CareBridge"
description: "A calm, warm, and accessible mobile design system for CareBridge, bridging elderly care between Hebrew-speaking families and multilingual live-in caregivers."
---

## Overview

CareBridge connects the adult children of an elderly parent with the parent's live-in foreign caregiver through daily translated voice reports and automatic bilingual messaging. The interface must feel **calm, warm, trustworthy, and deeply human**—never cold, sterile, or clinical like a hospital portal.

The system serves two distinct personas with medium technical comfort:

- **Michal (Family View, Hebrew RTL):** A 48-year-old busy working daughter who worries about her father. She needs to grasp how her father's day went at a single glance, surrounded by generous whitespace and clear hierarchy.
- **Maria (Caregiver View, Multilingual LTR):** A 38-year-old live-in caregiver from the Philippines (or speakers of Hindi, Nepali, or English) who does not speak Hebrew. She needs unmistakable, oversized touch targets, plain language in her own script, and zero visual clutter.

The design style combines **Soft Humanist Minimalism** with **high-contrast tactile clarity**: warm off-white surfaces, generous breathing room, soft rounded geometry, and restrained use of deep teal and warm peach-orange.

## Colors

The palette anchors on **Deep Teal** (`#2A716C`) for trust and calm focus, paired with **Very Light Teal** (`#E3F1EF`) for gentle containment and **Warm Off-White** (`#F7F5F0`) as a paper-like canvas that avoids stark clinical white.

- **Primary (`#2A716C`):** Deep teal for primary buttons, the 120px voice record button, links, and active bottom navigation items. Paired with white (`#FFFFFF`) text.
- **Secondary (`#E3F1EF`):** Very light teal for the "Today's Report" card background, status tags, and the user's own chat bubbles. Paired with dark blue-grey (`#1F2933`) text.
- **Accent (`#E8954A`):** Warm peach-orange used sparingly for small highlights such as unread message dots or gentle attention badges. **Always pair with dark text (`#1F2933`); never place white text on `#E8954A`.**
- **Background & Surface (`#F7F5F0` / `#FFFFFF`):** Warm off-white page background with crisp white elevated cards and input fields.
- **Text (`#1F2933` / `#5F6B76`):** Very dark blue-grey (`#1F2933`) for all main text, headings, and body copy, supported by muted slate (`#5F6B76` / `#555F6B`) for secondary text like dates and small captions.
- **Feedback (`#2E7D4F` / `#B3261E`):** Clear green for confirmations ("The report was sent") and accessible red for errors ("The report was not sent"). Always pair status colors with an icon and text label—never rely on color alone.

```yaml
colors:
  primary: "#2A716C"
  on-primary: "#FFFFFF"
  primary-hover: "#00504C"
  primary-container: "#E3F1EF"
  on-primary-container: "#1F2933"

  secondary: "#E3F1EF"
  on-secondary: "#1F2933"

  accent: "#E8954A"
  on-accent: "#1F2933"
  accent-soft: "#FFEDE2"
  on-accent-soft: "#2E1500"

  background: "#F7F5F0"
  on-background: "#1F2933"
  surface: "#FFFFFF"
  on-surface: "#1F2933"
  surface-muted: "#F2F1EC"
  on-surface-muted: "#555F6B"
  text: "#1F2933"
  text-muted: "#5F6B76"

  outline: "#91918D"
  outline-variant: "#E4E2DD"

  success: "#2E7D4F"
  on-success: "#FFFFFF"
  success-container: "#E3F3E8"
  on-success-container: "#00210F"

  error: "#B3261E"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#410001"
```

## Typography

CareBridge uses **Heebo** across family screens (supporting both Hebrew RTL and English) and **Noto Sans** on caregiver screens requiring Hindi (Devanagari) or Nepali script support.

- **Minimum size:** Keep all primary reading text, report summaries, chat messages, and button labels at **16px** or larger. Use **14px Medium** strictly for secondary captions, timestamps, and bottom-navigation labels.
- **Directionality:** Family screens render with `dir="rtl"` and right-aligned text; caregiver screens render with `dir="ltr"` in the caregiver's chosen language. Keep numeric timestamps and durations crisp and legible in both directions.

```yaml
typography:
  headline-lg:
    fontFamily: "Heebo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Heebo"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Heebo"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-strong:
    fontFamily: "Heebo"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Heebo"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Heebo"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  caregiver-headline:
    fontFamily: "Noto Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  caregiver-body:
    fontFamily: "Noto Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  caregiver-label:
    fontFamily: "Noto Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

CareBridge is designed mobile-first (`390px` viewport width) using a **single-column fluid layout** with generous breathing room and zero horizontal crowding.

- **8px Base Unit:** All padding, gaps, and margins follow multiples of 8px (`8px`, `16px`, `24px`, `32px`).
- **Touch Targets:** Every interactive control—buttons, inputs, and bottom navigation items—maintains a minimum height of **48px**. The primary caregiver voice record button is **120px × 120px** so it can be tapped effortlessly without looking closely.
- **Card & Screen Rhythm:** Screen edges use `16px` horizontal margins, cards use `16px` internal padding, and major vertical sections are separated by `24px`–`32px`.
- **RTL Mirroring:** On Hebrew family screens (`dir="rtl"`), directional icons (back arrows, send icons) and chat bubble alignment mirror automatically while keeping media controls intuitive.

```yaml
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  card-padding: 16px
  screen-margin: 16px
  section-gap: 24px
  touch-target: 48px
  record-button: 120px
```

## Elevation & Depth

Hierarchy relies on **warm tonal separation** and **very soft ambient shadows** rather than heavy drop shadows or harsh dark borders.

- **Canvas vs. Card:** The `#F7F5F0` warm off-white canvas sits behind crisp `#FFFFFF` cards. Cards carry a barely perceptible warm-tinted shadow (`0 2px 10px rgba(31, 41, 51, 0.06)`) to lift them gently off the background.
- **Tinted Containment:** The "Today's Report" highlight card, tags, and outgoing chat bubbles use `#E3F1EF` flat fill without shadows, signaling warmth and immediacy.
- **Navigation Bar:** The bottom navigation bar sits on `#FFFFFF` with a subtle `1px` top divider (`#E4E2DD`) and 3–4 clearly labeled destinations.

## Shapes

Soft, approachable geometry reinforces CareBridge's calm, non-clinical character:

- **12px Radius:** Applied to all cards and standard 48px action buttons.
- **24px Radius:** Applied to 48px pill-soft input fields, chat composers, and status/language tags.
- **Full Circle (`9999px`):** Reserved for the 120px voice record button, unread notification dots, and family/caregiver profile avatars.

```yaml
rounded:
  DEFAULT: 12px
  card: 12px
  button: 12px
  input: 24px
  tag: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, reassuring, and unhurried—never snappy or jarring.

- **Interactive Feedback:** Button presses and input focus borders transition smoothly in `150ms`.
- **View Transitions:** Cards and bottom sheets enter with a soft deceleration (`280ms`) and exit cleanly (`180ms`).
- **Recording State:** Only the active voice recording ring pulses gently to confirm audio capture. Nothing loops decoratively, and all animations honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  record-pulse:
    duration: 1200ms
    delay: 0ms
    timingFunction: ease-in-out
```

## Voice & Content Strategy

Every word in CareBridge should sound like a **calm, supportive family member**—clear, reassuring, and free of medical or technical jargon.

- **Tone:** Warm, direct, and respectful. Avoid robotic system phrasing ("Payload failed") or clinical terms ("Patient vitals").
- **Capitalization & Labels:** Use sentence case for headings, buttons, and labels. Action buttons describe the exact outcome ("Record daily update", "Send message", "Listen to original").
- **Status & Error Copy:** Confirmations reassure immediately ("The report was sent to Michal"). Errors explain calmly and offer one clear next step ("The report was not sent. Check your connection and tap to try again.").
- **Multilingual Clarity:** Keep sentences short so automatic translations between Tagalog, Hindi, Nepali, English, and Hebrew remain accurate and natural.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button & Record Button** → `@components/button.html` — `button-primary`, `button-secondary`, `button-record` (120px round teal with microphone icon), `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-filled`, `card-action`, `card-interactive` (with Hebrew RTL family examples)
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-error`, `input-field-icon`
- **Tabs & Bottom Navigation** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon` (white bottom navigation bar with 4 icons + labels, active in teal `#2A716C`)
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
