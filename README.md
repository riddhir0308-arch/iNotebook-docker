# React Todo List

A beautiful and modern todo list application built with React.js. This project features a clean, responsive design with smooth animations and intuitive user interactions.

## Features

- ✅ Add new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Clear all completed todos
- ✅ View todo statistics (remaining/completed)
- ✅ Responsive design for mobile and desktop
- ✅ Beautiful gradient UI with smooth animations
- ✅ Empty state with helpful messaging

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
react-todo-list/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddTodo.js
│   │   ├── TodoItem.js
│   │   └── TodoList.js
│   ├── App.js
│   ├── index.js
│   └── styles.css
├── package.json
├── webpack.config.js
└── README.md
```

## Technologies Used

- **React 18** - Frontend framework
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler
- **CSS3** - Styling with modern features
- **HTML5** - Markup

## Features in Detail

### Todo Management
- Add new todos with a simple input field
- Toggle todo completion status with checkboxes
- Delete individual todos
- Clear all completed todos at once

### User Experience
- Smooth animations and transitions
- Responsive design that works on all devices
- Intuitive keyboard interactions
- Visual feedback for all actions
- Empty state guidance for new users

### Visual Design
- Modern gradient background
- Glass-morphism effect for the main container
- Clean typography with Inter font
- Consistent spacing and color scheme
- Hover effects and micro-interactions

## Customization

You can easily customize the application by:

1. **Colors**: Modify the gradient colors in `styles.css`
2. **Fonts**: Change the font family in the CSS
3. **Layout**: Adjust spacing and sizing in the CSS
4. **Features**: Add new functionality in the React components

## License

This project is open source and available under the MIT License.
