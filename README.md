# BIOVERSE 3D

**Explore Biotechnology Beyond Textbooks.**

BIOVERSE 3D is a bilingual (English + Tamil) educational website concept for exploring biotechnology laboratory equipment.

## Current prototype

- Responsive landing page
- English / Tamil language toggle
- Search and category filters for 10 equipment modules
- Equipment detail modal with principle, parts and applications
- Interactive Three.js 3D viewer with rotate and zoom controls
- Educational safety note on equipment pages

## Run locally

This is a static website. You can use VS Code Live Server, or run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

The 3D viewer loads Three.js from jsDelivr, so an internet connection is needed.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. After GitHub finishes publishing, the site will be available at:
   `https://mdsheikabdulla572-svg.github.io/Biotech/`

## Important scope note

This is the first frontend prototype. The equipment models are stylised educational representations, not manufacturer-accurate engineering models. Google authentication, student profiles, persistent progress, verified expanded content, quizzes and AI assistance are planned for later phases.

## Technology

- HTML, CSS, JavaScript modules
- Three.js and OrbitControls
- Google Fonts

