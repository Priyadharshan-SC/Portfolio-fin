# Priyadharshan Santhanam — Interactive Developer Portfolio

An interactive retro-editorial developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**, supported by an **Express + MongoDB** contact backend.

---

## Visual Direction

- **Atmosphere:** Sky-blue daylight cloud backdrop (`#5AA6D2` → `#8DC8E7`), floating frosted metallic pill navigation, crisp white editorial poster cards, and Acid-Lime (`#BAFF2D`) bounding reticles and highlighters.
- **Typography:** `Fraunces` / `Cormorant Garamond` (editorial display serif), `Plus Jakarta Sans` (UI body), `JetBrains Mono` (scanner telemetry & system labels), and interactive retro hardware letter tiles.

---

## Chapters & Interactive Experiences

1. **Chapter 01 — Introduction ([Hero.tsx](client/src/sections/Hero.tsx) + [RetroMonitorHero.tsx](client/src/components/RetroMonitorHero.tsx)):** Kinetic typewriter status pill, assembled hardware letter typography (`Build.`), acid-lime highlighted intro, flanking floating pages (`Idea 97%` / `Draft v12 96%`), and centerpiece retro CRT monitor framing Priyadharshan's portrait with live scan reticle.
2. **Chapter 02 — Identity / About ([About.tsx](client/src/sections/About.tsx)):** Interactive identity scanner revealing verified academic details, engineering interests, and personal philosophy.
3. **Chapter 03 — Technical Universe ([Skills.tsx](client/src/sections/Skills.tsx)):** Six pull-out wooden/brass workspace drawers paired with a live technology specification inspector.
4. **Chapter 04 — Project Stories ([Projects.tsx](client/src/sections/Projects.tsx) + [ProjectStoryModal.tsx](client/src/components/ProjectStoryModal.tsx)):** Segmented project poster showcase (*OptiInspect AI*, *TN HealthBridge*, *TourEzy*, *RoadIntel*) opening into full chaptered case studies.
5. **Chapter 05 — Engineering Journey ([Experience.tsx](client/src/sections/Experience.tsx)):** *"The MAKING OF experiences"* clickable hardware letters + 3D angled book cover shelf opening into a two-page flip book.
6. **Chapter 06 — Achievements ([Achievements.tsx](client/src/sections/Achievements.tsx)):** Filterable archive of CRC Press research, NPTEL credential, hackathons, and editable certification placeholders.
7. **Chapter 07 — Coding Identity ([CodingProfiles.tsx](client/src/sections/CodingProfiles.tsx)):** Live public GitHub REST API telemetry alongside editable competitive coding cards.
8. **Chapter 08 — Contact ([Contact.tsx](client/src/sections/Contact.tsx)):** Validated form wired to `/api/contact` (with automatic `mailto:` fallback) and clickable closing hardware switchboard (`"Dream. Code. Innovate."`).

---

## Local Development

```bash
# Install dependencies
npm run install:all

# Start frontend (:5173) and backend (:5000) concurrently
npm run dev

# Type-check & build production bundle
npm run build
```
