# Design Guidelines for Daleel - Islamic AI Chatbot

## Design Approach

**Selected Approach:** Design System + Islamic Educational Apps Reference
- **Primary Inspiration:** Quran.com, Islamic educational platforms, and Material Design principles
- **Rationale:** Utility-focused app requiring excellent readability for sacred texts, clear information hierarchy, and cultural respect

## Core Design Principles

1. **Reverence through Simplicity** - Clean, distraction-free interfaces that honor the sacred content
2. **Typographic Excellence** - Exceptional readability for both Arabic (Uthmani script) and English
3. **Clear Content Separation** - Distinct visual treatment for Qur'an verses, Hadith, and AI responses
4. **Bilingual Harmony** - Seamless Arabic-English experience with RTL/LTR support

## Typography System

**Arabic Text (Uthmani Script):**
- Surah titles: 28-32px, medium weight
- Verse text: 24-28px, regular weight, generous line height (1.8-2.0)
- Verse numbers: 18px, styled distinctively (e.g., in circles)

**English Text:**
- Headings: 24-32px, semi-bold
- Body text: 16-18px, regular weight, line height 1.6
- UI elements: 14-16px

**Font Families:**
- Arabic: Scheherazade New or Amiri (via Google Fonts)
- English: Inter or Rubik (excellent bilingual support)

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-16
- Text content max-width: max-w-4xl (optimal for bilingual reading)

**Grid Structure:**
- Single column for text-heavy content (Qur'an, chat)
- Two-column split for Surah list (mobile: stacked)

## Component Library

### Navigation
- Top app bar with app name "دليل | Daleel"
- Tab navigation: "Chat" and "Qur'an Reader" (icons optional)
- Language toggle (AR/EN) in header

### Chat Interface
**Message Container:**
- User messages: Right-aligned, distinct background treatment
- AI responses: Left-aligned, different background treatment
- Source citations: Small text below responses with verse/hadith references
- Clear visual hierarchy: Question → Answer → Source

**Input Area:**
- Fixed bottom position
- Textarea with placeholder: "Ask a question about Islam..."
- Send button with icon
- Character limit indicator if needed

### Qur'an Reader Page

**Surah Selection:**
- List or grid view toggle
- Each Surah entry shows: Number, Arabic name, English name, verse count, revelation location (Meccan/Medinan)
- Search/filter functionality

**Reading View:**
- Continuous scroll (no pagination)
- Each verse as a distinct block:
  - Verse number in decorative element
  - Arabic text (large, centered or right-aligned)
  - English translation below (smaller, left-aligned)
  - Clear separator between verses (subtle line or spacing)
- Surah header: Bismillah, Surah name, revelation info
- Reading progress indicator (sticky top bar)

**Reading Controls:**
- Font size adjuster
- Text direction toggle
- Bookmark functionality

### Content Cards
**Hadith Display:**
- Narrator chain (Isnad) in smaller text
- Main text (Matn) prominently displayed
- Source reference (Bukhari, Muslim, etc.)
- Authenticity badge

### UI Elements
- Buttons: Rounded corners (rounded-lg), consistent padding (px-6 py-3)
- Form inputs: Clean borders, clear focus states
- Icons: Heroicons (CDN) for UI elements, Islamic geometric patterns for decorative elements
- Loading states: Subtle spinners or skeleton screens

## Special Considerations

**Arabic (RTL) Support:**
- Mirror layouts when Arabic is primary language
- Maintain proper text alignment
- Ensure icons and UI elements flip appropriately

**Content Respect:**
- Adequate whitespace around verses
- No ads or distracting elements on Qur'an reader
- Clear attribution for all sources
- Subtle dividers, never harsh lines cutting through verses

**Accessibility:**
- High contrast for text readability
- Keyboard navigation for all features
- Screen reader support for Arabic and English
- Font sizing controls

## Page Layouts

**Chat Page:**
- Header with navigation
- Messages area (scrollable, max-w-4xl centered)
- Fixed input at bottom

**Qur'an Reader:**
- Header with reader controls
- Surah selection (collapsible drawer or separate page)
- Reading area (full-width text container with max-w-4xl for optimal reading)

**No Hero Image Required** - This is a utility application focused on functionality over marketing aesthetics.

## Animation Guidelines
Minimal animations:
- Smooth page transitions
- Gentle scroll effects
- Message send/receive animations (subtle fade-in)

Avoid: Decorative animations that distract from sacred content