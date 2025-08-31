import React, { useRef } from "react";
import { useDrop } from "react-dnd";
import DraggableElement from "./DraggableElement";

const Canvas = ({ setSelected, elements, setElements, selectedElement }) => {
  const canvasRef = useRef(null);
  const [, drop] = useDrop(() => ({
    accept: "ELEMENT",
    drop: (item, monitor) => {
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      if (!canvasRect) return;
      const offset = monitor.getClientOffset();
      if (!offset) return;

      const x = offset.x - canvasRect.left;
      const y = offset.y - canvasRect.top;

      let defaultProperties = {};
      switch (item.type) {
        case "text": defaultProperties = { text: "Edit me", color: "#000000", fontSize: 16, width: 150, height: 24 }; break;
        case "heading": defaultProperties = { text: "Heading", color: "#000000", fontSize: 24, width: 200, height: 40 }; break;
        case "button": defaultProperties = { text: "Click me", color: "#ffffff", backgroundColor: "#007bff", fontSize: 16, width: 120, height: 40 }; break;
        case "input": defaultProperties = { text: "Enter text", color: "#000000", backgroundColor: "#ffffff", fontSize: 14, width: 200, height: 35 }; break;
        case "image": defaultProperties = { src: "https://placehold.co/150x100/e0e0e0/777?text=Image", width: 150, height: 100 }; break;
        default: break;
      }

      const newElement = { id: Date.now(), type: item.type, x, y, properties: defaultProperties };
      setElements((prev) => [...prev, newElement]);
    },
  }));

  return (
    <div className="canvas" onClick={() => setSelected(null)}>
      <div id="canvas-area" ref={(node) => { canvasRef.current = node; drop(node); }}>
        {elements.map((el) => (
          <DraggableElement
            key={el.id}
            element={el}
            setSelected={setSelected}
            setElements={setElements}
            isSelected={selectedElement?.id === el.id}
          />
        ))}
      </div>
    </div>
  );
};

export default Canvas;