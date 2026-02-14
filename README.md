# Neumorphic Blog Application

A modern, elegant blog platform built with React featuring a Neumorphism design system. Perfect for content creators who want to manage their blog with ease—no backend required!

## 🎨 Features

- **Neumorphism Design**: Beautiful, modern UI with soft shadows and minimalist aesthetics
- **Frontend-Only**: No backend or database needed—everything stored in localStorage
- **Admin Dashboard**: Easily create, edit, and delete blog posts
- **Like & Share System**: Frontend-managed engagement metrics
- **Timeline View**: Browse posts organized by year with interactive timeline
- **Recent Blogs Sidebar**: Quick access to your latest posts
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Local Storage**: Blogs persist automatically in your browser

## 🚀 Getting Started

### Prerequisites

- Node.js (v12 or higher)
- npm or yarn

### Installation

1. Navigate to the blog folder:

```bash
cd blog
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

### Create a New Blog

1. Click the **"New Blog"** button in the sidebar
2. Fill in the blog details:
   - Title
   - Author name
   - Image URL
   - Content (paragraphs separated by double line breaks)
3. Click **"Publish"** to save

### Edit a Blog

1. Click the **edit icon** (pencil) on any blog card or post
2. Update the content
3. Click **"Update"** to save changes

### Delete a Blog

1. Click the **delete icon** (trash) on any blog card or post
2. The blog will be removed immediately

### Like & Share

- Click the **heart icon** to like a post (count increases/decreases)
- Click the **share icon** to share a post (increments share count)
- Both actions are frontend-only and update instantly

### Browse Blogs

- **Home**: See all blogs in a card grid layout, sorted by most recent
- **Timeline**: View posts organized by year with an interactive timeline
- Click any blog card to read the full post

## 📁 Project Structure

```
blog/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Sidebar.css
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── BlogTimeline.jsx
│   │   ├── BlogTimeline.css
│   │   ├── BlogPost.jsx
│   │   ├── BlogPost.css
│   │   ├── BlogEditor.jsx
│   │   └── BlogEditor.css
│   ├── App.jsx
│   ├── App.css
│   ├── BlogContext.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Key Components

### BlogContext

Global state management for:

- Blog data
- Current page navigation
- Selected blog
- Blog editing mode
- Like/share functionality

### Sidebar

Navigation hub featuring:

- Logo and tagline
- Navigation buttons (Home, Timeline)
- Recent blogs list
- Create new blog button
- Inspirational footer quote

### Home

Main content page with:

- Blog grid layout
- Blog cards with images
- Like and share buttons
- Admin controls (edit/delete)
- "Read More" button

### BlogTimeline

Timeline view with:

- Year grouping
- Interactive timeline dots
- Blog cards in chronological order
- Smooth animations
- Admin controls

### BlogPost

Full blog post display with:

- Large hero image
- Author and date information
- Full content rendering
- Like and share buttons
- Admin edit/delete options

### BlogEditor

Blog creation/editing modal with:

- Form validation
- Image upload support
- Auto-save to localStorage
- Modal overlay design

## 🎨 Design System (Neumorphism)

### Colors

- **Background**: #e0e5ec to #f0f4f8 gradient
- **Surface**: #e8eef7
- **Text Primary**: #31344b
- **Text Secondary**: #67738b
- **Accent**: #6c5ce7 to #a29bfe gradient
- **Status**: Green (#00b894), Red (#d63031), Orange (#fdcb6e)

### Shadows

- Soft shadows create depth
- Inset shadows for input fields
- Elevated shadows on hover for interactivity

### Border Radius

- Consistent 12px border radius
- Rounded buttons and cards

## 💾 Data Storage

All blog data is automatically saved to browser's `localStorage` under the key `blogs`. This means:

- Your blogs persist across browser sessions
- No internet connection required
- Data stored locally on your device
- Clear browser data to reset

## 🔧 Customization

### Change Colors

Edit the CSS variables in `src/App.css`:

```css
:root {
  --accent-color: #your-color;
  --bg-color: #your-color;
  /* ... more variables ... */
}
```

### Add More Blogs

Default sample blogs are included. Simply add more using the "New Blog" button or edit `BlogContext.js` to add initial data.

### Modify Layout

All components are modular and can be easily customized independently.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Responsive design for mobile devices

## 🚀 Performance Tips

- Use optimized images for faster loading
- Keep blog content concise for better readability
- Use the timeline view to organize large numbers of posts

## 📝 License

Free to use and modify for personal or commercial projects.

## 🤝 Contributing

Suggestions and improvements welcome! Feel free to fork and contribute.

---

**Built with ❤️ using React and Neumorphism Design**

Happy blogging! 📝✨
