# AutoMail Studio – Email Automation Hub

> A museum-quality React webapp for managing LinkedIn-scraped job offer emails with n8n automation integration.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-1572B6?logo=css3)

---

## 🎯 Master Prompt

```
Build a museum-quality React Vite webapp for managing email automation campaigns 
scraped from LinkedIn job offers. The design should feel like a premium gallery 
space: warm whites, subtle shadows, refined typography, and elegant interactions.

Core Features:
1. MASONRY GRID of message cards with:
   - Company logo/name, role title, location, salary
   - Status badges (draft, scheduled, pending, sent, delivered, opened, replied, failed, bounced)
   - AI Score visualization (0-100)
   - Email preview (subject + body snippet)
   - Tags/labels
   - Recruiter info
   - Selection checkbox with bulk select support

2. SEARCH BAR with:
   - Instant filtering by company, role, recruiter, tags
   - Keyboard shortcut (Cmd/Ctrl + K)
   - Clear button and visual feedback

3. FILTER & SORT CONTROLS:
   - Status filter chips (clickable, multi-select)
   - Sort dropdown (date, AI score, company, status)
   - Result count display
   - Select all / Deselect all toggle

4. VIEW MESSAGE MODAL:
   - Full email content (to, cc, subject, body)
   - AI Analysis breakdown (match score, keyword match, seniority fit, response likelihood)
   - Timeline (scraped → created → scheduled → sent → opened → replied)
   - Status changer dropdown
   - Edit button

5. EDIT MESSAGE MODAL:
   - Editable fields: to, cc, subject, body
   - Status selector
   - Schedule date/time picker
   - AI suggestions buttons (placeholder for future integration)
   - Save / Cancel / Delete actions

6. BULK ACTIONS BAR (floating, appears on selection):
   - Selected count
   - Send Now, Schedule, Mark as Draft, Delete
   - Clear selection

7. N8N CONNECTION:
   - Connect/Disconnect button in header
   - Connection modal with URL input
   - Visual feedback for connection status
   - Prepared hooks for workflow triggering

Aesthetic Guidelines:
- Color palette: warm whites (#faf9f7), subtle charcoals (#1a1a18), muted accents
- Typography: Playfair Display for headings, Inter for body, JetBrains Mono for code
- Spacing: generous whitespace, 8px grid system
- Shadows: subtle, layered (gallery-like depth)
- Animations: smooth fade-in, scale-in, slide-in (300-400ms, ease-out)
- Responsive: 4-col masonry → 3 → 2 → 1 column

Tech Stack:
- React 19 + Vite (JavaScript, no TypeScript)
- CSS Modules for component styling
- Custom hooks for state management
- Dummy data files with 60+ rich message records
- Prepared for future n8n API integration
```

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header/           # App header with branding, stats, n8n connect
│   ├── SearchBar/        # Search input with keyboard shortcuts
│   ├── FilterBar/        # Status filters, sort, select controls
│   ├── MasonryGrid/      # CSS columns-based masonry layout
│   ├── MessageCard/      # Individual message card component
│   ├── Modal/            # ViewModal & EditModal components
│   └── BulkActions/      # Floating bulk action bar
├── data/
│   ├── messages.js       # 60 dummy message records + utilities
│   └── workflows.js      # n8n workflow configurations
├── hooks/
│   ├── useMessages.js    # Message filtering, sorting, CRUD
│   └── useN8nConnection.js # n8n connection state
├── styles/
│   └── globals.css       # Design tokens, reset, animations
├── App.jsx               # Main application component
├── App.module.css        # App-level styles
└── main.jsx              # Entry point
```

---

## 🎨 Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | #faf9f7 | Page background |
| `--color-bg-card` | #ffffff | Card backgrounds |
| `--color-text-primary` | #1a1a18 | Primary text |
| `--color-accent-primary` | #2c2c2a | Buttons, focus states |
| `--color-ai-high` | #6b9b8a | AI scores 80+ |
| `--color-ai-medium` | #9bb87a | AI scores 60-79 |
| `--color-ai-low` | #c9a67a | AI scores <60 |

### Typography

- **Display**: Playfair Display (headings, titles)
- **Body**: Inter (paragraphs, UI text)
- **Mono**: JetBrains Mono (code, data)

### Spacing Scale

`4px → 8px → 12px → 16px → 20px → 24px → 32px → 40px → 48px → 64px → 80px → 96px`

---

## 🔌 n8n Integration (Prepared)

The app is prepared for n8n integration with:

```javascript
// src/hooks/useN8nConnection.js
const { 
  isConnected, 
  connect, 
  disconnect, 
  triggerWorkflow 
} = useN8nConnection();

// Trigger a workflow
await triggerWorkflow('wf_1', { messageIds: [...] });
```

### Connection Flow
1. Click "Connect n8n" button
2. Enter your n8n instance URL
3. App stores connection state
4. Use `triggerWorkflow()` to send data to n8n webhooks

### Webhook Endpoints (Example)
```
POST https://your-n8n.com/webhook/send-email
POST https://your-n8n.com/webhook/schedule-email
POST https://your-n8n.com/webhook/update-status
```

---

## 📊 Data Model

### Message Schema

```javascript
{
  id: 'msg_abc123',
  company: {
    name: 'Google',
    domain: 'google.com',
    logo: 'https://logo.clearbit.com/google.com'
  },
  role: 'Senior Frontend Engineer',
  location: 'San Francisco, CA',
  salaryRange: '$200k - $250k',
  recruiter: {
    name: 'Sarah Chen',
    email: 'sarah.chen@google.com',
    linkedIn: 'https://linkedin.com/in/sarah-chen'
  },
  email: {
    subject: 'Exciting Senior Frontend Engineer Opportunity at Google',
    body: '...',
    to: 'sarah.chen@google.com',
    cc: null
  },
  status: 'scheduled', // draft|scheduled|pending|sent|delivered|opened|replied|failed|bounced
  aiScore: 87,
  aiAnalysis: {
    matchScore: 92,
    keywordMatch: 85,
    seniorityFit: 90,
    industryRelevance: 88,
    responselikelihood: 75
  },
  tags: ['high-priority', 'remote', 'series-b'],
  workflowId: 'wf_1',
  scheduledAt: '2024-12-15T09:00:00Z',
  sentAt: null,
  openedAt: null,
  repliedAt: null,
  createdAt: '2024-12-10T14:30:00Z',
  updatedAt: '2024-12-10T14:30:00Z',
  metadata: {
    source: 'linkedin',
    jobPostUrl: 'https://linkedin.com/jobs/view/123456',
    scrapedAt: '2024-12-09T10:00:00Z',
    version: 1
  }
}
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + K` | Focus search bar |
| `Escape` | Clear search / Close modal |

---

## 🔮 Future Enhancements

- [ ] Real n8n API integration
- [ ] Email template builder
- [ ] Advanced scheduling (recurring, timezone-aware)
- [ ] Analytics dashboard
- [ ] Team collaboration features
- [ ] Export to CSV/JSON
- [ ] Dark mode
- [ ] Drag-and-drop card reordering

---

## 📄 License

MIT
