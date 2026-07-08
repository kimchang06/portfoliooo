# Jing Chang Portfolio Design Plan

## 1. Site Map

- Home
  - Hero with name, short positioning statement, and floating circular project previews
  - Featured bubbles link directly into case study details
- Profile
  - Biography
  - Education background
  - Design philosophy
  - Career goal
  - Interdisciplinary experience
  - Skills
  - Resume download
- High School Projects
  - Visual Arts / Pure Drawing
  - Graphic Design System I
  - Graphic Design System II
  - Installation Design
  - Competition Project
  - Original PDF archive link
- College Projects
  - Drawing gallery
  - 3D gallery
  - Digital Studio gallery
  - Original PDF archive link
- Contact
  - Email
  - Phone
  - Instagram
  - Contact form
- Case Study Template
  - Project name
  - Time
  - Course name
  - Tools
  - Project background
  - Final outcome
  - Personal reflection

## 2. Wireframe Plan

### Home

- Fixed glass navigation at top.
- Full viewport underwater-inspired hero.
- Center: large `JING CHANG` wordmark.
- Around the name: five to six circular project images drifting like bubbles.
- Below name: short design positioning statement and two primary actions.
- Interaction: click any bubble to open a project case study modal.

### Profile

- Left column: portrait or studio image.
- Right column: biography and four compact information cards.
- Below: three-column skill/download area.
- Skills are separated into Design Tools and Development Skills.
- Resume card functions as the download entry.

### High School Projects

- Intro heading plus archive PDF strip.
- Gallery grid with five cards.
- Each card shows image, category, title, and short summary.
- Click opens the shared case study template.

### College Projects

- Intro heading plus archive PDF strip.
- Three large category cards: Drawing, 3D, Digital Studio.
- Clicking a category updates the subgallery below.
- Subgallery cards open the same shared case study template.

### Contact

- Left: direct contact tiles for email, phone, and Instagram.
- Right: simple contact form using `mailto:` because the site has no backend.

## 3. Design System

### Visual Direction

- Keywords: modern, clean, ocean, flat illustration, hand-crafted, calm, portfolio-ready.
- References: Apple-like spacing and polish, Awwwards-style immersive hero, Behance-style project cards.
- Avoids heavy decorative clutter; uses soft motion and refined spacing.

### Typography

- Display: Playfair Display, used for the large hero name.
- Interface/body: Inter, used for navigation, content, cards, and forms.
- Letter spacing remains neutral for readability.

### Color Tokens

- Ink: `#102233`
- Paper: `#fbfdff`
- Foam: `#eff8f7`
- Mist: `#d9eef2`
- Sea: `#7cc8cf`
- Deep Sea: `#0e5c73`
- Coral: `#ff8f7a`
- Kelp: `#8abf8a`
- Sun: `#f6d58b`

### Buttons

- Primary: dark filled pill, white text.
- Secondary: translucent white pill with soft border.
- Hover: subtle lift and ocean-colored shadow.

### Spacing

- Page max width: `1180px`.
- Section vertical padding: `118px` desktop, `84px` mobile.
- Grid gap: `16px` to `28px`.
- Card padding: `12px` image cards, `24px-42px` content panels.

### Components

- Glass navigation
- Floating work bubbles
- Section heading
- Profile information cards
- Skill pills
- Project cards
- Category cards
- Archive strip
- Case study modal
- Contact tiles
- Contact form

## 4. Project File Structure

```text
作品集/
  index.html
  styles.css
  script.js
  DESIGN_PLAN.md
  作品集高中.pdf
  大学绘画.pdf
  assets/
    profile-placeholder.svg
    work-placeholder.svg
    Jing_Chang_Resume_Placeholder.txt
```

## 5. Home High-Fidelity Visual Concept

- The first screen opens as a light underwater field with soft grid texture, pale sunlight, and transparent ocean shapes.
- `JING CHANG` appears oversized, centered, and calm, acting as the primary brand signal.
- Circular cropped project previews float around the name like bubbles. They are intentionally sparse so the hero feels premium rather than crowded.
- The hero uses a restrained palette: white, deep blue ink, sea blue, sun yellow, and muted green.
- Motion is slow and ambient. The bubbles drift gently; hover states slightly scale the preview image.
- The user can immediately enter work by clicking a bubble or scrolling to project sections.
