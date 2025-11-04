# AuthorVerificationBar Component - Implementation Guide

## 📦 What's Included

This implementation provides a complete, production-ready **AuthorVerificationBar** component for your crypto casino affiliate website with:

✅ Clean horizontal layout (desktop) / vertical (mobile)
✅ Author name with role badge
✅ Updated date display
✅ Fact-checker with green checkmark
✅ Share button with social media popover (Facebook, X, WhatsApp)
✅ Hover tooltips for author/fact-checker with LinkedIn links
✅ Full accessibility (keyboard navigation, ARIA labels)
✅ Responsive design
✅ TypeScript types included

---

## 🚀 Installation Steps

### 1. Install Required Dependencies

```bash
npm install @radix-ui/react-popover lucide-react clsx tailwind-merge
```

### 2. Copy Files to Your Next.js Project

Copy these files into your project:

```
your-project/
├── components/
│   ├── casino/
│   │   └── AuthorVerificationBar.tsx    ← Main component
│   └── ui/
│       └── popover.tsx                   ← Popover component
└── lib/
    └── utils.ts                          ← Utility functions
```

### 3. Configure TypeScript (if needed)

Add this to your `tsconfig.json` if you don't have path aliases set up:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

---

## 📝 Usage Example

### In Your Casino Review Page

**File:** `/app/[country]/casino/[slug]/page.tsx`

```tsx
import { AuthorVerificationBar } from "@/components/casino/AuthorVerificationBar"

export default async function CasinoReviewPage({ params }: { params: { slug: string } }) {
  // Fetch casino data from Sanity
  const casino = await getCasinoBySlug(params.slug)

  // Get current URL (for sharing)
  const currentUrl = `https://yourdomain.com/${params.country}/casino/${params.slug}`
  const pageTitle = `${casino.name} Review - Your Site Name`

  return (
    <div className="max-w-4xl mx-auto px-4">
      {/* Hero Section */}
      <section className="mb-8">
        {/* ... your hero content ... */}
      </section>

      {/* Author Verification Bar */}
      <AuthorVerificationBar
        author={casino.author}
        factChecker={casino.factChecker}
        updatedDate={casino.publishedAt || casino.lastVerified}
        shareUrl={currentUrl}
        shareTitle={pageTitle}
      />

      {/* Rest of your content */}
      <section className="mt-8">
        {/* ... review content ... */}
      </section>
    </div>
  )
}
```

---

## 🎨 Customization

### Adjusting Colors

The component uses your design system colors. To customize:

```tsx
// In AuthorVerificationBar.tsx, find these classes and adjust:

// Role badge background
className="bg-gray-100"  // Change to bg-gray-50 for lighter

// Checkmark color
className="text-green-500"  // Change to text-blue-500 for blue

// Share button hover
className="hover:bg-gray-100"  // Adjust hover state
```

### Changing Layout

Desktop layout is controlled by:
```tsx
className="flex flex-col md:flex-row md:items-center md:justify-between"
```

To make it always horizontal:
```tsx
className="flex flex-row items-center justify-between"
```

---

## 📱 Responsive Behavior

**Mobile (<768px):**
- Stacks vertically
- Author/date/fact-checker on left
- Share button below content

**Desktop (≥768px):**
- Horizontal layout
- Share button aligned to the right
- Tooltips positioned to avoid overflow

---

## ♿ Accessibility Features

✅ **Keyboard Navigation:**
- Tab through all interactive elements
- Enter/Space to open popovers
- Escape to close popovers

✅ **Screen Readers:**
- All buttons have `aria-label` attributes
- Icons have `aria-hidden="true"`
- Semantic HTML structure

✅ **Focus Management:**
- Visible focus rings (blue outline)
- Proper focus trap in popovers

---

## 🧪 Testing Checklist

- [ ] Hover over author name → Shows tooltip with bio and LinkedIn link
- [ ] Hover over fact-checker name → Shows tooltip with bio and LinkedIn link
- [ ] Click share button → Shows social media icons
- [ ] Click Facebook icon → Opens Facebook share dialog
- [ ] Click X icon → Opens Twitter share dialog
- [ ] Click WhatsApp icon → Opens WhatsApp share
- [ ] Tab through all elements → Proper keyboard navigation
- [ ] Test on mobile → Stacks vertically, tooltips don't overflow
- [ ] Test with long names/bios → Content doesn't break layout
- [ ] Test without LinkedIn link → LinkedIn section doesn't render

---

## 🔧 Sanity CMS Requirements

### Author Schema

Your Sanity author documents should have this structure:

```typescript
{
  _type: 'author',
  name: string,              // e.g., "Leslie Barrie"
  role: string,              // e.g., "Senior Content Creator"
  bio: string,               // Short bio text
  slug: { current: string }, // e.g., "leslie-barrie"
  socialLinks: {
    linkedin?: string,       // LinkedIn profile URL
  }
}
```

### Casino Schema

Your casino documents should reference authors:

```typescript
{
  _type: 'casino',
  // ... other fields ...
  author: reference to 'author',
  factChecker: reference to 'author',
  publishedAt: datetime,
  lastVerified: datetime,
}
```

### Sanity Query

Make sure your Sanity query fetches author data:

```typescript
export async function getCasinoBySlug(slug: string) {
  return await client.fetch(
    groq`*[_type == "casino" && slug.current == $slug][0]{
      ...,
      "author": author->{
        name,
        role,
        bio,
        slug,
        socialLinks
      },
      "factChecker": factChecker->{
        name,
        role,
        bio,
        slug,
        socialLinks
      }
    }`,
    { slug }
  )
}
```

---

## 🎯 Features Breakdown

### 1. Author Tooltip
- Displays on hover/focus
- Shows author name (linked to author profile page)
- Shows short bio
- LinkedIn link (if available)
- Closes on click outside or Escape key

### 2. Fact-Checker Tooltip
- Same functionality as author tooltip
- Green checkmark icon before text
- Emphasizes verification/trust

### 3. Share Button
- Default state: Gray share icon
- Hover state: Light gray background
- Click: Shows social media icons
- Three platforms: Facebook, X (Twitter), WhatsApp
- Each opens in new tab with pre-filled share text

### 4. Responsive Design
- Desktop: Horizontal layout, share button on right
- Mobile: Vertical stack, full width
- Tooltips adjust position to stay on screen

---

## 🐛 Troubleshooting

### "Module not found: Can't resolve '@/components/...'"

**Solution:** Ensure your `tsconfig.json` has the `@/*` path alias configured:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Tooltips overflow off screen on mobile

**Solution:** The Popover component automatically adjusts position, but you can force it:

```tsx
<PopoverContent className="w-72" align="start" side="bottom">
```

### Share links don't include correct URL

**Solution:** Make sure you're passing the full URL (including domain):

```tsx
const currentUrl = `https://yourdomain.com${pathname}`
```

Or use client-side:

```tsx
'use client'
const currentUrl = typeof window !== 'undefined' ? window.location.href : ''
```

---

## 🎨 Design Tokens Used

| Element | Color | Tailwind Class |
|---------|-------|----------------|
| Author name | Near black | `text-gray-900` |
| "By" / "Updated" text | Medium gray | `text-gray-600` |
| Role badge background | Light gray | `bg-gray-100` |
| Role badge text | Medium gray | `text-gray-600` |
| Green dot separator | Green | `text-green-500` |
| Checkmark | Green | `text-green-500` |
| Share icon | Gray | `text-gray-600` |
| Share hover | Light gray | `hover:bg-gray-100` |
| Borders | Gray | `border-gray-200` |

---

## 📚 Additional Resources

- [Radix UI Popover Docs](https://www.radix-ui.com/docs/primitives/components/popover)
- [Lucide Icons](https://lucide.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Next.js App Router](https://nextjs.org/docs/app)

---

## 📄 License

This component is part of your crypto casino affiliate website project.

---

**Questions or issues?** Let me know and I'll help you integrate this into your project! 🚀
