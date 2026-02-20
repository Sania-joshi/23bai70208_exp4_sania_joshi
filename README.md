# Experiment-4: State Management & Performance

**Developer:** Sania Joshi

## Overview

This project demonstrates advanced React patterns and best practices focusing on state management optimization and performance. It implements a multi-page application with modern glassmorphism UI design and comprehensive state management using Context API, useReducer, and useMemo hooks.

## Key Features Implemented ✨

### React Hooks & Patterns
- **Context API** - Global state management for theme and tasks
- **useReducer** - Centralized state mutations with defined actions
- **useMemo** - Performance optimization preventing unnecessary recalculations
- **useState** - Local component state management
- **useEffect** - Side effects and DOM updates for theme application
- **useContext** - Accessing global state across all components

### State Management Features
- **Actions:** ADD_TASK, DELETE_TASK, TOGGLE_THEME
- **Global State:** Theme (light/dark) and Tasks array
- **Task Optimization:** useMemo prevents recalculation of task statistics
- **Memoized Computations:** Total tasks, filtered tasks, activity summary

### UI/UX Features
- **Glassmorphism Design** - Modern frosted glass effect with backdrop blur
- **Dark/Light Theme** - Full theme support with CSS variables
- **Smooth Animations** - Fade-in, slide-up, scale-in with staggered delays
- **Responsive Design** - Mobile, tablet, and desktop breakpoints
- **Interactive Components** - Theme toggle, task management, filtering

### Routing & Pages
1. **Home (Hero Section)** - Project overview and feature showcase
2. **Projects** - Feature list, reducer actions, and tech stack
3. **Analytics** - Task manager with add/delete functionality
4. **Dashboard** - Reports and statistics with advanced filtering

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
http://localhost:5174
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation with MUI AppBar & theme toggle
│   ├── ThemeToggle.jsx # Theme switcher button
│   ├── Footer.jsx      # Footer component
│   ├── CardComponent.jsx # Reusable card
│   ├── FilterBar.jsx   # Filter component
│   └── HeroSection.jsx # Hero section
├── context/
│   ├── AppContext.jsx      # Context creation
│   └── AppProvider.jsx     # Provider with useReducer
├── reducer/
│   └── appReducer.jsx      # Action handlers
├── pages/
│   ├── Home.jsx       # Home page (HeroSection)
│   ├── Projects.jsx   # Projects showcase
│   ├── Analytics.jsx  # Task manager with MUI components
│   └── Dashboard.jsx  # Dashboard & reports with MUI
├── theme/
│   └── muiTheme.js    # Material UI theme configuration
├── App.jsx            # Main app with MUI ThemeProvider
├── main.jsx           # Entry point
└── index.css          # Global styles with CSS variables
```

## Dark/Light Theme Implementation

The theme system is managed globally via Context API and Material UI ThemeProvider:

```jsx
// User clicks theme toggle
// Dispatch TOGGLE_THEME action
// AppProvider updates state.theme
// App.jsx reads theme state and applies MUI theme
// Material UI components update instantly
// CSS variables update entire UI
```

### Theme Architecture
- **Context API** - Manages theme state globally (`state.theme`)
- **MUI ThemeProvider** - Wraps entire app with Material UI theme
- **CSS Variables** - Fallback styling for non-MUI components
- **Light Theme:** Purple gradient (#6a5acd → #4c51bf)
- **Dark Theme:** Navy gradient (#1a1a2e → #0f3460)

### Theme Features
- ✨ Glassmorphism effect on all Material UI components
- 🎨 Custom color palette with pink and purple accents
- 🌗 Automatic light/dark mode switching
- 📱 Responsive design maintained across all themes
- ⚡ Smooth transitions between theme changes

## Technologies Used

- **React 19.2.0** - UI library with modern hooks
- **React Router DOM 7.13.0** - Client-side routing
- **Material UI 7.3.8** - Comprehensive React component library
- **MUI Icons 7.3.8** - Material Design icons library
- **Emotion 11.14.0** - CSS-in-JS library (MUI dependency)
- **Vite 7.3.1** - Lightning-fast build tool
- **CSS3** - Modern styling with variables and animations
- **Poppins Font** - Modern typography

## Performance Optimizations

1. **useMemo Hooks** - Prevents expensive recalculations
   - Task statistics computation
   - Filtered task lists
   - Activity summaries
   - Three or more memoized values

2. **useReducer Pattern** - Efficient state updates
   - Centralized mutations with 3+ actions
   - Predictable state changes
   - Easy to debug and maintain

3. **Lazy Rendering** - Components only re-render when dependencies change
4. **Material UI Theming** - Efficient theme switching with MUI ThemeProvider
5. **CSS Variables** - Dynamic styling without JavaScript overhead
6. **Emotion CSS-in-JS** - Optimized style injection and updates

## How to Use Each Feature

### Add a Task
1. Go to Analytics page
2. Type task in input field
3. Press Enter or click "Add Task"

### Delete a Task
1. Click the delete (✕) button on any task
2. Task is removed from state

### Toggle Theme
1. Click the moon/sun icon in navbar
2. Theme switches between light and dark
3. All pages update instantly

### View Dashboard
1. Navigate to Dashboard page
2. View task statistics and completion rate
3. Filter tasks by status (All/Completed/Pending)
4. Add random sample tasks

## Code Examples

### Using useContext for Global State
```jsx
const { state, dispatch, totalTasks } = useContext(AppContext);
// Access theme, tasks, and dispatch actions
```

### Using useReducer with 3+ Actions
```jsx
dispatch({ type: 'ADD_TASK', payload: 'New task' });
dispatch({ type: 'DELETE_TASK', payload: index });
dispatch({ type: 'TOGGLE_THEME' });
```

### Using useMemo for Optimization (3+ Instances)
```jsx
// Example 1: Task statistics
const taskStats = useMemo(() => {
  const total = state.tasks.length;
  const completed = Math.floor(total * 0.6);
  return { total, completed };
}, [state.tasks]);

// Example 2: Filtered tasks
const filteredTasks = useMemo(() => {
  return state.tasks.filter(/* condition */);
}, [state.tasks, filterType]);

// Example 3: Activity summary
const activitySummary = useMemo(() => {
  return { theme: state.theme, lastTask: state.tasks[0] };
}, [state]);
```

### Material UI Button with Glassmorphism
```jsx
import { Button } from '@mui/material';

<Button 
  variant="contained" 
  onClick={handleAddTask}
  startIcon={<AddIcon />}
>
  Add Task
</Button>
```

### Material UI Theme Provider
```jsx
import { ThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme } from './theme/muiTheme';

const muiTheme = state.theme === 'light' ? lightTheme : darkTheme;

<ThemeProvider theme={muiTheme}>
  <App />
</ThemeProvider>
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Learning Outcomes

After exploring this project, you will understand:
- ✓ How to implement global state with Context API
- ✓ When and how to use useReducer with 3+ actions for complex state
- ✓ Performance optimization with useMemo (3+ instances)
- ✓ Multi-page routing with React Router (4+ pages)
- ✓ Dark/Light theme implementation with Material UI
- ✓ Material UI integration and theming
- ✓ Glassmorphism design patterns with CSS and Material UI
- ✓ CSS animations, transitions, and CSS variables
- ✓ Component composition and reusability
- ✓ How to combine custom CSS with Material UI for unique design
- ✓ State management best practices (Context + Reducer)
- ✓ Responsive design across mobile, tablet, and desktop

## Material UI Integration Notes

### Components Using Material UI
- **AppBar** - Navigation bar with integrated theme indicator
- **Toolbar** - Navigation layout in Navbar
- **Button** - Action buttons with custom glassmorphism styling
- **Card** - Container for content with glass effect
- **TextField** - Input fields with frosted glass appearance
- **IconButton** - Icon-based buttons for actions
- **Typography** - Text components with theme-aware styling
- **List & ListItem** - Task list rendering
- **Chip & LinearProgress** - UI indicators and progress visualization
- **Box** - Flexible layout component

### Custom MUI Theme Features
- Grid glassmorphism overlay on all components
- Pink (#f472b6) and purple (#a78bfa) color accents
- Smooth transitions and hover effects
- Full dark mode support with custom palette
- Border radius adjusted for modern aesthetic
- Box shadows matching glassmorphism design

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Developer

**Sania Joshi** - Full-stack development student experimenting with advanced React patterns and Material UI integration

## License

This project is open source and available under the MIT License.
#   2 3 b a i 7 0 2 0 8 _ e x p 4 _ s a n i a _ j o s h i  
 #   2 3 b a i 7 0 2 0 8 _ e x p 4 _ s a n i a _ j o s h i  
 