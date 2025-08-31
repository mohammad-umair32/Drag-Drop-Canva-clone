# Drag-and-Drop Page Builder

A responsive React page builder that lets you drag and drop UI elements (Text, Heading, Button, Input, Image) onto a canvas, then edit their properties and layout visually.  
Works seamlessly on desktop, tablet, and mobile devices.

---

## Features

- **Sidebar Elements Panel:**  
  Drag elements (Text, Heading, Button, Input, Image) from the sidebar onto the canvas.

- **Canvas Area:**  
  Drop elements anywhere on the canvas.  
  Move and resize elements by dragging.

- **Properties Panel:**  
  Select any element to edit its properties (text, color, size, etc.).  
  Delete elements from the canvas.

- **Responsive Design:**  
  - On desktop/tablet: Sidebar is always visible.
  - On mobile: Sidebar slides in/out; drag an element and the sidebar closes automatically for easy dropping.

- **Touch & Mouse Support:**  
  Drag-and-drop works with both mouse and touch (using `react-dnd` and `react-dnd-touch-backend`).

---

## Getting Started

### 1. **Install Dependencies**

```bash
npm install
```

### 2. **Run the App**

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## Usage

### **Add Elements**
- Click the sidebar toggle (`☰`) on mobile or use the sidebar on desktop/tablet.
- Drag any element from the sidebar onto the canvas.

### **Move & Resize**
- Drag elements to reposition them.
- Use the resize handle (bottom-right corner) to resize.

### **Edit Properties**
- Click an element to select it.
- Edit its properties in the right panel (text, color, size, etc.).
- Delete the element using the "Delete Element" button.

### **Mobile Experience**
- On mobile, sidebar overlays the canvas.
- When you start dragging, the sidebar closes so you can drop the element anywhere.

---

## Project Structure

```
src/
  components/
    Canvas.jsx
    DraggableElement.jsx
    PropertiesPanel.jsx
    sidebar.jsx
  index.css
  App.jsx
```

- **App.jsx:** Main app layout and state management.
- **sidebar.jsx:** Sidebar and draggable element definitions.
- **Canvas.jsx:** Canvas area and drop logic.
- **DraggableElement.jsx:** Individual draggable/resizable elements.
- **PropertiesPanel.jsx:** Element property editor.
- **index.css:** All styles and responsive rules.

---

## Dependencies

- [React](https://react.dev/)
- [react-dnd](https://react-dnd.github.io/react-dnd/about)
- [react-dnd-html5-backend](https://react-dnd.github.io/react-dnd/docs/backends/html5)
- [react-dnd-touch-backend](https://react-dnd.github.io/react-dnd/docs/backends/touch)

---

## License

MIT

---

## Author 

Mohammad Umair