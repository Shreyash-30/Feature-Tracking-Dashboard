# Feature Dashboard

A React project created to practice and master **React Hooks** and **useState** state management.

## 🎯 Project Purpose

This project serves as a learning playground for understanding:
- **useState Hook**: Managing component-level state
- **State Updates**: How React handles state changes and re-renders
- **Event Handling**: Responding to user interactions
- **Component Composition**: Building reusable components with proper state management

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The application will run on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
FeatureDashboard/
├── src/
│   ├── Components/
│   │   ├── FeatureDashboard.jsx    # Main component with state management
│   │   └── style/                   # Component styling
│   ├── App.jsx                      # Root application component
│   ├── App.css                      # Global styles
│   ├── main.jsx                     # Application entry point
│   └── index.css                    # Base styles
├── index.html                       # HTML template
├── package.json                     # Dependencies and scripts
├── vite.config.js                   # Vite configuration
└── eslint.config.js                 # Linting rules
```

## 📚 Learning Concepts

### useState Hook
The `useState` hook allows functional components to have state. It returns an array with two elements:
- Current state value
- Function to update that state value

Example:
```javascript
const [count, setCount] = useState(0);
```

### Key Takeaways
- State updates trigger component re-renders
- Each component instance has its own state
- State should be immutable (don't modify it directly)
- Use functional updates for dependent state changes

## 🛠 Tech Stack

- **React**: UI library with hooks support
- **Vite**: Fast build tool and dev server
- **CSS**: Styling (can be enhanced with Tailwind CSS)
- **ESLint**: Code quality and best practices

## ✨ Features

- Interactive dashboard demonstrating state management
- Multiple state variables for different features
- Event handlers showcasing state updates
- Component re-rendering on state changes

## 📝 Notes

This project is specifically designed for learning purposes. It demonstrates best practices for:
- Writing functional components with hooks
- Managing component state efficiently
- Organizing components and styling
- Building interactive user interfaces

## 🔗 Resources

- [React Hooks Documentation](https://react.dev/reference/react/hooks)
- [useState API Reference](https://react.dev/reference/react/useState)
- [Vite Documentation](https://vitejs.dev/)

---

**Created for**: React Hooks & useState Learning Practice
