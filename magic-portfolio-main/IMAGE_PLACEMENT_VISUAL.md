# 📸 IMAGE PLACEMENT VISUAL GUIDE

## 1. PROFILE PHOTO (MOST IMPORTANT!)

```
Location: /public/images/avatar.jpeg

Displayed on:
┌─────────────────────────────────────┐
│  Homepage - About Button            │
│  ┌─────────────────────────────────┐│
│  │ [🖼️] Learn About Me              ││
│  │       (Profile pic shown here)   ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘

Also shown:
- About page header
- Project team member section
- Header/Navigation (sometimes)

Recommendation: 
- Professional headshot
- 300-400px square format
- Clear, well-lit photo
- Formal or semi-formal setting
```

---

## 2. SOCIAL SHARING IMAGE (OG - OPEN GRAPH)

```
Location: /public/images/og/home.jpg

Used When:
- Sharing portfolio link on Twitter/X
- Sharing on LinkedIn
- Facebook sharing
- WhatsApp sharing

Shows as:
┌──────────────────────────┐
│ [IMAGE]  Your Portfolio  │
│          Punith N S      │
│ Backend Developer...     │
└──────────────────────────┘

Size: 1200x630px
Recommendation:
- Your portfolio title/name graphic
- Your face + professional text overlay
- Eye-catching design
- High contrast colors
```

---

## 3. PROJECT IMAGES - BLOOD BANK SYNDICATE

```
Location: /public/images/projects/project-01/

Files needed:
├── cover-01.jpg (Primary image)
├── cover-02.jpg (Secondary image)
└── (optional) cover-03.jpg, cover-04.jpg

Displayed on:
┌─────────────────────────────────────┐
│     Blood Bank Syndicate Platform    │
│  ┌─────────────────────────────────┐│
│  │                                 ││
│  │      [📷 cover-01.jpg]          ││
│  │      (Main project image)       ││
│  │                                 ││
│  └─────────────────────────────────┘│
│                                     │
│  Project gallery carousel           │
└─────────────────────────────────────┘

Recommendations:
- Application UI screenshots
- Dashboard mockups
- System architecture diagrams
- Feature demonstration images
- Size: 1600x1200px or similar
```

---

## 4. PROJECT IMAGES - GREEN BUILDING SYSTEM

```
Location: /public/images/projects/project-02/

Files needed:
├── cover-01.jpg (Primary image)
├── cover-02.jpg (Secondary image)
└── (optional) cover-03.jpg, cover-04.jpg

Displayed on:
┌─────────────────────────────────────┐
│  Green Building Waste Management     │
│  ┌─────────────────────────────────┐│
│  │                                 ││
│  │      [📷 cover-01.jpg]          ││
│  │      (Project showcase)         ││
│  │                                 ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘

Recommendations:
- Collection bin photos/mockups
- Dashboard or tracking interface
- Analytics visualization
- Environmental impact metrics display
- Before/after sustainability metrics
```

---

## 5. GALLERY IMAGES - HORIZONTAL

```
Location: /public/images/gallery/

Files needed:
├── horizontal-1.jpg (1600x1000px)
├── horizontal-2.jpg (1600x1000px)
├── horizontal-3.jpg (1600x1000px)
└── horizontal-4.jpg (1600x1000px)

Displayed on:
┌──────────────────────┐
│    Gallery Page      │
│  ┌────────────────┐  │
│  │               │  │
│  │ [horizontal] │  │
│  │  images in   │  │
│  │   masonry     │  │
│  │    layout     │  │
│  │               │  │
│  └────────────────┘  │
└──────────────────────┘

Suggestions:
- horizontal-1: Blood Bank project highlight
- horizontal-2: Green Building project highlight
- horizontal-3: Code/architecture sample
- horizontal-4: Development environment/tools showcase
```

---

## 6. GALLERY IMAGES - VERTICAL

```
Location: /public/images/gallery/

Files needed:
├── vertical-1.jpg (1000x1400px)
├── vertical-2.jpg (1000x1400px)
├── vertical-3.jpg (1000x1400px)
└── vertical-4.jpg (1000x1400px)

Displayed on:
┌──────────────────────┐
│    Gallery Page      │
│  ┌────────────────┐  │
│  │               │  │
│  │ [vertical]   │  │
│  │  images in   │  │
│  │   masonry     │  │
│  │    layout     │  │
│  │               │  │
│  └────────────────┘  │
└──────────────────────┘

Suggestions:
- vertical-1: Backend code/architecture
- vertical-2: Database design diagram
- vertical-3: Web development sample
- vertical-4: Full-stack project showcase
```

---

## COMPLETE FILE TREE

```
public/images/
│
├── avatar.jpeg
│   └── Size: 300-400px square
│       Format: JPG/PNG
│       Purpose: Profile photo
│
├── og/
│   └── home.jpg
│       └── Size: 1200x630px
│           Format: JPG
│           Purpose: Social media sharing
│
├── projects/
│   ├── project-01/
│   │   ├── cover-01.jpg  ← Blood Bank (Primary)
│   │   └── cover-02.jpg  ← Blood Bank (Secondary)
│   │
│   └── project-02/
│       ├── cover-01.jpg  ← Green Building (Primary)
│       └── cover-02.jpg  ← Green Building (Secondary)
│
├── gallery/
│   ├── horizontal-1.jpg  ← 1600x1000px
│   ├── horizontal-2.jpg
│   ├── horizontal-3.jpg
│   ├── horizontal-4.jpg
│   ├── vertical-1.jpg    ← 1000x1400px
│   ├── vertical-2.jpg
│   ├── vertical-3.jpg
│   └── vertical-4.jpg
│
└── trademarks/
    └── (existing branding files)
```

---

## STEP-BY-STEP IMPLEMENTATION

### Step 1: Profile Photo
```bash
1. Take/prepare your professional headshot
2. Resize to 400x400px
3. Save as avatar.jpeg
4. Copy to: /public/images/avatar.jpeg
5. Test: Should appear in "Learn About Me" button on homepage
```

### Step 2: Social Sharing Image
```bash
1. Create or design your social share image (1200x630px)
2. Include your name: "Punith N S"
3. Include your title: "Java Developer | Backend Systems"
4. Make it eye-catching and professional
5. Save as home.jpg
6. Copy to: /public/images/og/home.jpg
7. Test: Share portfolio link to see preview
```

### Step 3: Project Images
```bash
1. Collect/create screenshots for Blood Bank project
2. Save first two as: cover-01.jpg, cover-02.jpg
3. Copy to: /public/images/projects/project-01/
4. Collect/create screenshots for Green Building project
5. Save as: cover-01.jpg, cover-02.jpg
6. Copy to: /public/images/projects/project-02/
7. Test: Visit /work to see projects with images
```

### Step 4: Gallery Images
```bash
1. Prepare 4 horizontal images (1600x1000px each)
2. Save as: horizontal-1.jpg, horizontal-2.jpg, etc.
3. Copy to: /public/images/gallery/
4. Prepare 4 vertical images (1000x1400px each)
5. Save as: vertical-1.jpg, vertical-2.jpg, etc.
6. Copy to: /public/images/gallery/
7. Test: Visit /gallery to see masonry layout
```

---

## QUICK CHECKLIST ✓

After adding all images:

```
[ ] Profile photo added: /public/images/avatar.jpeg
    └─ Appears on homepage "Learn About Me" button
    
[ ] OG image added: /public/images/og/home.jpg
    └─ Test by sharing link on social media
    
[ ] Blood Bank images: /public/images/projects/project-01/
    ├─ cover-01.jpg
    └─ cover-02.jpg
    
[ ] Green Building images: /public/images/projects/project-02/
    ├─ cover-01.jpg
    └─ cover-02.jpg
    
[ ] Gallery horizontal: /public/images/gallery/
    ├─ horizontal-1.jpg
    ├─ horizontal-2.jpg
    ├─ horizontal-3.jpg
    └─ horizontal-4.jpg
    
[ ] Gallery vertical: /public/images/gallery/
    ├─ vertical-1.jpg
    ├─ vertical-2.jpg
    ├─ vertical-3.jpg
    └─ vertical-4.jpg

[ ] Run: npm run dev
[ ] Test all pages load images correctly
[ ] No broken image links in browser console
```

---

## IMAGE OPTIMIZATION TIPS

Before uploading, optimize your images:

```bash
# On macOS - using ImageOptim
1. Download ImageOptim (free)
2. Drag images onto ImageOptim window
3. It optimizes automatically

# Using command line - ImageMagick
convert image.jpg -quality 85 -resize 1600x1200 optimized.jpg

# Online tools:
- TinyPNG.com (compress PNG/JPG)
- CompressJPEG.com
- Squoosh.app (Google's tool)
```

**Goal**: Keep images under 500KB each for fast loading

---

## TROUBLESHOOTING

### Image not showing?
1. Check filename matches exactly (case-sensitive)
2. Check file is in correct folder
3. Clear browser cache (Cmd+Shift+R or Ctrl+Shift+R)
4. Restart dev server: npm run dev

### Image looks blurry?
- Resize to correct dimensions first
- Use high-quality source image
- Compress but don't over-compress

### OG image not showing on social media?
- Test on: opengraph.xyz
- Ensure image is at least 1200x630px
- Some platforms cache, try again later

---

## DONE! 🎉

Once all images are added, your portfolio will be complete and professional!
Visit each page to verify:
- [ ] Homepage (profile button, featured project)
- [ ] About page (profile photo)
- [ ] Work page (project images)
- [ ] Gallery page (gallery masonry)
- [ ] Test social sharing (OG image preview)