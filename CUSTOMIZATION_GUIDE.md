# Customization Guide

This guide helps you customize the NFA website for your specific needs.

## 🎨 Quick Customizations

### 1. Change School Name Everywhere

**Files to update:**
- `app/layout.tsx` - Line 7 (metadata title)
- `components/common/Navigation.tsx` - Line 18 (logo text)
- `components/sections/Hero.tsx` - Line 159 (heading)
- `components/common/Footer.tsx` - Line 86 (brand name)

**Search and replace:** "National Future Academy" → "Your School Name"

### 2. Change Color Scheme

**Edit: `tailwind.config.js`**

```javascript
colors: {
  navy: '#0a1428',          // Background color
  gold: '#d4af37',          // Primary accent
  light: '#f8f9fa',         // Text color
  accent: '#ff6b9d',        // Secondary accent
}
```

**Also update:** `styles/globals.css` (neon-glow, gradient-text classes)

### 3. Add Your Logo

1. Place logo image in `public/logo.png`
2. Update `components/common/Navigation.tsx`:
```tsx
import Image from 'next/image';

<Image 
  src="/logo.png" 
  alt="Logo" 
  width={40} 
  height={40} 
/>
```

### 4. Update Contact Information

**Edit: `components/common/Footer.tsx`**

```tsx
// Line ~130-140
const contactInfo = [
  { icon: MapPin, text: 'Your Address' },
  { icon: Phone, text: '+91 (XXX) XXX-XXXX' },
  { icon: Mail, text: 'your.email@school.edu' },
];
```

### 5. Change Hero Video

**Edit: `components/sections/Hero.tsx` - Line 95**

```tsx
<video src="YOUR_VIDEO_URL" />
```

Use any video hosting service (YouTube, Vimeo) or upload to `/public/`

---

## 📝 Content Updates

### Update Homepage Text

Each section component has text that you can modify:

1. **Hero Title** - `components/sections/Hero.tsx:159`
2. **Hero Subtitle** - `components/sections/Hero.tsx:167`
3. **Features** - `components/sections/WhyChooseNFA.tsx:11-32`
4. **Stats** - `components/sections/QuickStats.tsx:8-13`

### Update Page Content

Each page file in `app/[page-name]/page.tsx` contains customizable content.

**Example - Update Facilities Page:**
- `app/facilities/page.tsx` - Modify facility names and descriptions

---

## 🔗 Add Navigation Links

**Edit: `components/common/Navigation.tsx` - Line 21-37**

```tsx
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Your Page', href: '/your-page' },
  // Add more items
];
```

---

## 🎯 Add New Sections

### Create a New Component

1. **Create file:** `components/sections/NewSection.tsx`

```tsx
'use client';

import { motion } from 'framer-motion';

export default function NewSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-navy to-navy/50">
      <h2 className="section-title">Your Section Title</h2>
      {/* Your content */}
    </section>
  );
}
```

2. **Add to homepage:** `app/page.tsx`

```tsx
import NewSection from '@/components/sections/NewSection';

export default function Home() {
  return (
    <>
      {/* ... existing sections */}
      <NewSection />
    </>
  );
}
```

---

## 📊 Update Data & Charts

### Change Academic Performance Data

**Edit: `components/sections/AcademicExcellence.tsx` - Line 7-19**

```tsx
const performanceData = [
  { subject: 'Your Subject', score: 95, target: 90 },
  // Add more subjects
];
```

### Update Statistics

**Edit: `components/sections/QuickStats.tsx` - Line 8-13**

```tsx
const stats = [
  { icon: Users, number: 'YOUR_NUMBER', label: 'Your Label', ... },
];
```

---

## 🎭 Add Features to Sections

### Add New Facility

**Edit: `components/sections/CampusFacilities.tsx` - Line 8**

```tsx
const facilities = [
  {
    icon: YourIcon,
    title: 'Your Facility',
    description: 'Description',
    features: ['Feature 1', 'Feature 2'],
    image: 'bg-gradient-to-br from-COLORX to-COLORY',
  },
];
```

### Add Student Club

**Edit: `components/sections/StudentLife.tsx` - Line 8**

```tsx
const categories = [
  {
    title: 'New Category',
    icon: Icon,
    items: ['Item 1', 'Item 2'],
    color: 'from-COLORX to-COLORY',
  },
];
```

---

## 🖼️ Update Gallery

**Edit: `components/sections/Gallery.tsx` - Line 18**

Add or modify gallery images:

```tsx
const images = [
  { id: 1, category: 'academics', title: 'Your Photo', height: 'h-64' },
];
```

---

## 💬 Update Testimonials

**Edit: `components/sections/Testimonials.tsx` - Line 8**

```tsx
const testimonials = [
  {
    name: 'Student Name',
    role: 'Position',
    text: 'Testimonial text',
    image: '👨‍🎓',
    rating: 5,
  },
];
```

---

## 🔐 Add Environmental Variables

**Create: `.env.local`** (copy from `.env.example`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_GA_ID=your_ga_id
DATABASE_URL=your_database_url
```

---

## 🎨 Font Customization

**Edit: `app/layout.tsx` - Line 12-14**

Replace the current Google Font with your preferred font:

```tsx
<link 
  href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@400;600;700&display=swap" 
  rel="stylesheet" 
/>
```

---

## 📱 Responsive Breakpoint Customization

**Edit: `tailwind.config.js`**

```javascript
theme: {
  extend: {
    screens: {
      'xs': '320px',
      'sm': '640px',
      // Your custom breakpoints
    }
  }
}
```

---

## 🔔 Add Google Analytics

**Edit: `app/layout.tsx`**

Add before closing `</body>`:

```tsx
<script
  async
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
/>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
    `,
  }}
/>
```

---

## 📧 Add Email Integration

**Example using Nodemailer:**

1. Install: `npm install nodemailer`

2. Create API route: `app/api/email/route.ts`

```typescript
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const { email, message } = await req.json();
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: email,
    to: process.env.EMAIL_TO,
    subject: 'New Message from NFA',
    text: message,
  });

  return Response.json({ success: true });
}
```

---

## 🔗 Add External Links

**For Social Media:**

Edit `components/common/Footer.tsx` social links:

```tsx
const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/your-page', label: 'Facebook' },
  // Update href to your social profiles
];
```

---

## 🚀 Performance Optimization

### Image Optimization

```tsx
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority // For above-the-fold images
/>
```

### Code Splitting

Already enabled in Next.js 14, no additional configuration needed.

---

## 🧪 Testing Your Changes

```bash
# Development with hot reload
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Production build
npm run build
npm start
```

---

## 📚 Common Customization Tasks

### Add a New Page

1. Create `app/your-page/page.tsx`
2. Use similar structure to existing pages
3. Add link to navigation

### Change Button Text

Search for button text in component files and update.

### Modify Animation Speed

Edit `tailwind.config.js` keyframes duration (e.g., `'float': '6s'`)

### Update Stats Numbers

Edit values in `components/sections/QuickStats.tsx`

---

## 🆘 Troubleshooting Customization

### Issue: Changes not showing
- Hard refresh: `Ctrl+Shift+R`
- Restart dev server: `npm run dev`
- Clear `.next` folder

### Issue: Styling breaks
- Check Tailwind class names syntax
- Verify no conflicting CSS
- Check `globals.css` for conflicts

### Issue: Components not rendering
- Check imports are correct
- Verify component export statements
- Check file names and paths

---

## 💡 Tips for Customization

1. **Always use the search feature** to find all instances
2. **Test on mobile** after each change
3. **Keep backups** of original files
4. **Use Git** to track changes
5. **Update documentation** when making changes
6. **Test animations** on different browsers

---

## 📞 Getting Help

- Check `README.md` for technical details
- Review component comments for implementation details
- Check Tailwind CSS docs: https://tailwindcss.com
- Check Framer Motion docs: https://www.framer.com/motion/

---

**Happy Customizing! 🎉**
