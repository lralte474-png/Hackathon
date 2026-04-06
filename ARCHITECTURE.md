# Travel Stories Platform - Architecture Document

## Overview
A dual-sided platform connecting tourists with locals through immersive, story-driven travel experiences. Starting with **Local Mode MVP** for content contribution.

---

## Phase 1: Local Mode MVP

### 1.1 Core Features

#### A. Story Management
- **Upload Stories**: Locals can upload text-based stories with rich formatting
- **Attach Media**: Add images/photos to stories
- **Metadata**: Location (map-based), category, tags, language
- **Story Status**: Draft, Published, Featured

#### B. Location-Based Tagging
- **Map-based Submission**: Click on map to tag story location
- **Address/Coordinates**: Automatic geocoding or manual entry
- **Location Verification**: Show nearby existing stories

#### C. User Contributions Dashboard
- **My Stories**: View, edit, or delete contributed stories
- **Analytics**: Views, likes, comments (future)
- **Status Tracking**: Draft/Published/Approved

### 1.2 User Flows

```
Local User Journey:
1. Sign up / Login (with basic validation)
   ↓
2. Navigate to "Local Mode"
   ↓
3. Click "Share a Story"
   ↓
4. Select Location (map click or search)
   ↓
5. Upload Photos (drag & drop or file picker)
   ↓
6. Write Story (text editor with formatting)
   ↓
7. Add Metadata (category, tags, language)
   ↓
8. Preview & Submit
   ↓
9. View in Dashboard
```

---

## 2. Technical Architecture

### 2.1 Frontend Structure

```
src/
├── components/
│   ├── LocalMode/
│   │   ├── LocalModeDashboard.jsx        # Main hub for locals
│   │   ├── LocalModeDashboard.css
│   │   ├── StoryForm/
│   │   │   ├── StoryForm.jsx              # Multi-step form
│   │   │   ├── LocationSelector.jsx       # Map-based location picker
│   │   │   ├── MediaUploader.jsx          # Drag & drop image upload
│   │   │   ├── StoryEditor.jsx            # Rich text editor
│   │   │   └── StoryForm.css
│   │   ├── StoryList/
│   │   │   ├── MyStories.jsx              # Dashboard of user's stories
│   │   │   ├── StoryCard.jsx              # Individual story preview
│   │   │   └── StoryList.css
│   │   └── StoryDetail/
│   │       ├── StoryDetail.jsx            # Full story view
│   │       └── StoryDetail.css
│   ├── MapComponent/
│   │   ├── MapComponent.jsx               # Refactored for dual-mode
│   │   ├── MapLayer.jsx                   # Story markers on map
│   │   └── MapComponent.css
│   ├── Auth/
│   │   ├── AuthModal.jsx                  # Login/Signup
│   │   ├── LocalAuth.jsx                  # Local-specific auth
│   │   └── Auth.css
│   ├── Common/
│   │   ├── Header.jsx                     # Navigation
│   │   ├── ModeToggle.jsx                 # Tourist/Local switch
│   │   ├── Sidebar.jsx                    # Sidebar panel
│   │   └── Common.css
│   └── TouristMode/                       # Future phase
│       └── TouristModeDashboard.jsx
├── hooks/
│   ├── useStories.js                      # Stories CRUD logic
│   ├── useAuth.js                         # Auth state management
│   ├── useLocation.js                     # Geolocation logic
│   └── useMediaUpload.js                  # File upload handling
├── utils/
│   ├── storageManager.js                  # Mock localStorage API
│   ├── validators.js                      # Form validation
│   ├── imageProcessing.js                 # Image compression, preview
│   ├── coordinates.js                     # Coordinate utilities
│   └── mockData.js                        # Sample stories for demo
├── context/
│   ├── AuthContext.jsx                    # Global auth state
│   ├── StoriesContext.jsx                 # Global stories state
│   └── AppContext.jsx                     # Global app state
├── App.jsx                                # Main app with mode routing
├── App.css
├── index.css
└── main.jsx
```

### 2.2 Data Model (Frontend/Mock)

#### Story Object
```javascript
{
  id: "story_" + timestamp,
  author: {
    id: "user_123",
    name: "John Local",
    avatar: "url",
    bio: "Local storyteller"
  },
  title: "The Hidden Monastery",
  content: "HTML formatted text",
  location: {
    lat: 40.7128,
    lng: -74.0060,
    address: "Central Park, NYC",
    country: "USA"
  },
  images: [
    {
      id: "img_1",
      url: "data:image/...",
      caption: "Main entrance",
      order: 1
    }
  ],
  metadata: {
    category: "historical",
    tags: ["monastery", "ancient", "spiritual"],
    language: "en",
    readTime: "5 min",
    createdAt: timestamp,
    updatedAt: timestamp
  },
  status: "published", // draft, published, featured
  stats: {
    views: 0,
    likes: 0,
    shares: 0
  }
}
```

#### User Object (Mock)
```javascript
{
  id: "user_" + timestamp,
  name: "John Local",
  email: "john@example.com",
  bio: "Local storyteller from hometown",
  avatar: "url",
  location: "New York, USA",
  joinedDate: timestamp,
  stories: ["story_1", "story_2"],
  isVerified: false
}
```

---

## 3. Component Breakdown

### 3.1 LocalModeDashboard
**Purpose**: Main hub for local contributors  
**Features**:
- Summary stats (total stories, views)
- Quick action buttons ("Create Story", "View Analytics")
- List of user's stories with status badges
- Recent activity feed

### 3.2 StoryForm (Multi-Step)
**Step 1**: Location Selection
- Interactive map with click-to-select
- Search address input
- Show nearby existing stories as reference

**Step 2**: Media Upload
- Drag & drop area
- File picker for multiple images
- Preview thumbnails
- Image compression (client-side)
- Reorder images

**Step 3**: Story Content
- Rich text editor (simple formatting: bold, italic, lists)
- Title & description fields
- Character count indicator

**Step 4**: Metadata
- Category dropdown (historical, natural, cultural, spiritual, etc.)
- Tag input (auto-suggestions)
- Language selection
- Content warning options

**Step 5**: Review & Submit
- Full story preview
- Edit links for each section
- Submit button with validation

### 3.3 MyStories List
**Features**:
- Cards showing story previews
- Status badge (draft/published/featured)
- Quick stats (views, date)
- Actions: Edit, Delete, Duplicate, Share
- Filter/sort options (date, status, category)

### 3.4 MapComponent (Refactored)
**Changes**:
- Remove traffic heatmap
- Add story markers (different color for locals' mode)
- Click marker → view story
- Show story preview on hover
- Layer toggle: All Stories / My Stories

---

## 4. State Management

### 4.1 AuthContext
```javascript
{
  user: null | User,
  isLoading: false,
  error: null,
  login: (email, password) => {},
  signup: (name, email, password) => {},
  logout: () => {},
  isAuthenticated: boolean
}
```

### 4.2 StoriesContext
```javascript
{
  stories: [Story],
  userStories: [Story],
  selectedStory: null | Story,
  isLoading: false,
  error: null,
  createStory: (storyData) => {},
  updateStory: (id, updates) => {},
  deleteStory: (id) => {},
  fetchStories: () => {},
  searchStories: (query) => {}
}
```

### 4.3 AppContext
```javascript
{
  currentMode: "local" | "tourist",
  setMode: (mode) => {},
  isMapOpen: boolean,
  setMapOpen: (bool) => {}
}
```

---

## 5. Implementation Phases

### Phase 1A: Foundation (Weeks 1-2)
- [ ] Project setup & component structure
- [ ] Authentication context & mock login
- [ ] Basic map integration
- [ ] Routing between Local/Tourist modes

### Phase 1B: Local Mode Core (Weeks 3-4)
- [ ] Story form with 5-step wizard
- [ ] Location selector component
- [ ] Media upload & preview
- [ ] Rich text editor integration
- [ ] LocalModeDashboard

### Phase 1C: Data & Persistence (Week 5)
- [ ] Mock localStorage API
- [ ] Stories context & hooks
- [ ] CRUD operations for stories
- [ ] Sample data generation

### Phase 1D: Refinement & Polish (Week 6)
- [ ] UI/UX improvements
- [ ] Form validation & error handling
- [ ] Responsive design
- [ ] Testing & bug fixes

### Phase 2: Tourist Mode (Future)
- [ ] Location-based notifications
- [ ] Audio storytelling
- [ ] Gesture-based UI
- [ ] Ethical tourism features

---

## 6. Tech Stack Details

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Leaflet** - Map library
- **React Router** - Routing
- **TipTap** or **Draft.js** - Rich text editor
- **React Hot Toast** - Notifications
- **CSS Modules** - Styling

### Data Storage (Phase 1)
- **localStorage** - Browser storage for mock data
- **IndexedDB** - For larger media storage (future)

### Future Backend
- **Node.js + Express** - API server
- **PostgreSQL** - Database
- **S3/Cloud Storage** - Media uploads
- **Socket.io** - Real-time features

---

## 7. Key Design Decisions

1. **Frontend-Only MVP**: No backend dependency for faster iteration
2. **Mock Data**: Realistic sample stories for testing
3. **Multi-Step Form**: Reduces cognitive load, guides users
4. **Map-Based Location**: Natural for spatial storytelling
5. **Image Compression**: Client-side for better UX
6. **localStorage + IndexedDB**: Persistent mock data without backend

---

## 8. Success Metrics (MVP)

- ✅ Locals can create & publish stories
- ✅ Stories persist across sessions
- ✅ Map displays all stories
- ✅ Full CRUD functionality for own stories
- ✅ Responsive on desktop & tablet
- ✅ Form validation & error handling

---

## 9. Future Enhancements (Post-MVP)

- Real backend API integration
- User authentication with password hashing
- Email verification
- Story comments & ratings
- Community moderation
- Analytics dashboard
- Search & filtering
- Tourist Mode with notifications
- Audio narration
- Mobile app with offline support
- Ethical tourism recommendations
