import { useState, useEffect } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { TouchBackend } from "react-dnd-touch-backend";
import './index.css'
import Sidebar from "./components/sidebar";
import PropertiesPanel from "./components/PropertiesPanel";
import Canvas from "./components/Canvas";

// Detect touch device
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;


export default function App() {
  const [elements, setElements] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    if (showSidebar && window.innerWidth <= 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [showSidebar]);

  const handleAddItem = (type, coords) => {
    let defaultProperties = {};
    switch (type) {
        case "text": defaultProperties = { text: "Edit me", color: "#000000", fontSize: 16, width: 150, height: 24 }; break;
        case "heading": defaultProperties = { text: "Heading", color: "#000000", fontSize: 24, width: 200, height: 40 }; break;
        case "button": defaultProperties = { text: "Click me", color: "#ffffff", backgroundColor: "#007bff", fontSize: 16, width: 120, height: 40 }; break;
        case "input": defaultProperties = { text: "Enter text", color: "#000000", backgroundColor: "#ffffff", fontSize: 14, width: 200, height: 35 }; break;
        case "image": defaultProperties = { src: "https://placehold.co/150x100/e0e0e0/777?text=Image", width: 150, height: 100 }; break;
        default: break;
    }
    const newElement = { 
        id: Date.now(), 
        type, 
        x: coords?.x ?? 50, 
        y: coords?.y ?? 50, 
        properties: defaultProperties 
    };
    setElements((prev) => [...prev, newElement]);
    setShowSidebar(false);
  };

  return (
    <DndProvider backend={isTouchDevice ? TouchBackend : HTML5Backend} options={isTouchDevice ? { enableMouseEvents: true } : undefined}>
      <div className="app-container">
        <button className="sidebar-toggle" onClick={() => setShowSidebar(true)}>☰</button>
        {showSidebar && <div className="sidebar-overlay" onClick={() => setShowSidebar(false)}></div>}
        <Sidebar 
            showSidebar={showSidebar} 
            closeSidebar={() => setShowSidebar(false)}
            
        />
        <div className="main-section">
          <Canvas
            setSelected={setSelected}
            elements={elements}
            setElements={setElements}
            selectedElement={selected}
          />
          <PropertiesPanel
            selected={selected}
            elements={elements}
            setElements={setElements}
            setSelected={setSelected}
          />
        </div>
      </div>
    </DndProvider>
  );
}