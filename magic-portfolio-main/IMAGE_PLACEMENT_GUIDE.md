# Portfolio Personalization Guide - Image & Photo Placement

## Overview
Your portfolio has been updated with your personal details. Now you need to add your own images and profile photos to complete the personalization. Here's a comprehensive guide on where to add them.

---

## 🎯 Priority Images to Add

### 1. **Profile/Avatar Image** (HIGH PRIORITY)
**Location**: `/public/images/avatar.jpeg`
- **Size**: Recommend 300x300px to 400x400px square format
- **Format**: JPG or PNG
- **Usage**: Displayed in the header, on the home page, and throughout your portfolio
- **Best Type**: Professional headshot or professional photo

**Files that Reference This**:
- Home page button
- About page profile section
- Project team member profile

---

## 2. **Open Graph Image** (HIGH PRIORITY)
**Location**: `/public/images/og/home.jpg`
- **Size**: 1200x630px (standard OG image size)
- **Format**: JPG
- **Usage**: Social media sharing preview when your portfolio link is shared
- **Best Type**: Your portfolio title card or professional graphic

---

## 3. **Project Images** (MEDIUM PRIORITY)

### Blood Bank Syndicate Platform
**Location**: `/public/images/projects/project-01/`
- `cover-01.jpg` - Main project cover image
- `cover-02.jpg` - Secondary project image
- Add more as needed (cover-03.jpg, cover-04.jpg, etc.)
- **Size**: 1600x1200px or similar (landscape)
- **Best Type**: 
  - Screenshots of the application interface
  - System architecture diagram
  - User flow diagrams
  - Demo screenshots

### Green Building Waste Management
**Location**: `/public/images/projects/project-02/`
- `cover-01.jpg` - Main project image
- `cover-02.jpg` - Secondary image
- **Best Type**:
  - Collection bin photos or mockups
  - Dashboard/analytics screenshots
  - Environmental impact visualizations
  - Project demonstration photos

---

## 4. **Gallery Images** (MEDIUM PRIORITY)
**Location**: `/public/images/gallery/`

### Horizontal Images (add to existing or replace):
- `horizontal-1.jpg` - Blood Bank Syndicate project showcase
- `horizontal-2.jpg` - Green Building project showcase
- `horizontal-3.jpg` - Another project or skill demo
- `horizontal-4.jpg` - Development/coding work sample

### Vertical Images:
- `vertical-1.jpg` - Backend development work
- `vertical-2.jpg` - Database/architecture work
- `vertical-3.jpg` - Web development samples
- `vertical-4.jpg` - Data structures/algorithm visualization

**Size Guidelines**:
- Horizontal: 1600x1000px or similar
- Vertical: 1000x1400px or similar

---

## 5. **Additional Project Images** (OPTIONAL)

If you want to add more project showcase images, create new folders:
- `/public/images/projects/project-03/` - For future projects
- `/public/images/projects/project-04/` - For additional projects

Then reference them in the gallery or create new project MDX files.

---

## 📋 Image Replacement Checklist

```
[ ] Add your profile photo to: /public/images/avatar.jpeg
[ ] Add OG image to: /public/images/og/home.jpg
[ ] Add Blood Bank project images: /public/images/projects/project-01/
    [ ] cover-01.jpg
    [ ] cover-02.jpg
[ ] Add Green Building project images: /public/images/projects/project-02/
    [ ] cover-01.jpg
    [ ] cover-02.jpg
[ ] Add gallery horizontal images: /public/images/gallery/
    [ ] horizontal-1.jpg through horizontal-4.jpg
[ ] Add gallery vertical images:
    [ ] vertical-1.jpg through vertical-4.jpg
```

---

## 🎨 Image Recommendations

### Profile Photo
- Professional headshot
- Clear face visibility
- Good lighting
- Plain or professional background
- Dimensions: 300x300px to 400x400px (square)

### Project Images
- High-quality screenshots of your work
- If no working application, create mockups or diagrams
- Include UI/UX samples showing your work
- Architecture diagrams or system design visuals

### Gallery Images
- Show variety of your work
- Mix of project screenshots, code samples, and demos
- Professional presentation
- Consistent style/branding

---

## 🚀 How to Add Images

1. Navigate to the respective folder in `/public/images/`
2. Replace or add the JPG/PNG files
3. Make sure filenames match exactly as referenced in the code
4. Restart your development server to see changes

**Development Server Command**:
```bash
npm run dev
```

---

## 📝 Files Updated with Your Info

✅ **src/resources/content.js**
- Personal details (name, email, role)
- Home page headline and subline
- About page introduction
- Technical skills section
- Social media links

✅ **src/app/work/projects/blood-bank-syndicate.mdx**
- Project description and features
- Technologies and outcomes

✅ **src/app/work/projects/green-building-waste.mdx**
- Project overview and vision
- Sustainability focus
- Key components

✅ **src/app/blog/posts/ai-ml-data-science.mdx**
- Updated to focus on backend development
- Data structures and Java concepts
- System design principles

---

## 🎯 Next Steps

1. **Gather Your Images**: Collect profile photos and project screenshots
2. **Optimize Images**: Resize and compress for web (optimize for 100KB-500KB each)
3. **Add to Folders**: Place images in the correct `/public/images/` subdirectories
4. **Test Locally**: Run `npm run dev` and check the portfolio looks correct
5. **Deploy**: When satisfied, deploy your portfolio to production

---

## 💡 Pro Tips

- Use tools like ImageOptim (macOS) or ImageMagick to optimize images
- Keep consistent image quality and style across the portfolio
- Test on different screen sizes to ensure responsive display
- Update gallery images periodically as you complete new projects
- Consider adding a cover image for future blog posts in `/images/og/blog/`

---

## 📞 Support

If you need to add more content later:
- Add new projects by creating `.mdx` files in `/src/app/work/projects/`
- Add new blog posts by creating `.mdx` files in `/src/app/blog/posts/`
- Update content in `/src/resources/content.js` for any text changes
- Add new project folders in `/public/images/projects/` as needed