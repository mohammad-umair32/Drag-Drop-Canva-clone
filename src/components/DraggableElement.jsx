import React from "react";

const DraggableElement = ({ element, setSelected, setElements, isSelected }) => {
  const handleDragResizeStart = (e, action) => {
    e.stopPropagation();
    setSelected(element);

    const isTouchEvent = e.type.startsWith('touch');
    if (isTouchEvent) {
        e.preventDefault();
    }
    
    const startX = isTouchEvent ? e.touches[0].clientX : e.clientX;
    const startY = isTouchEvent ? e.touches[0].clientY : e.clientY;
    
    const initialX = element.x;
    const initialY = element.y;
    const initialWidth = element.properties.width;
    const initialHeight = element.properties.height;

    const handleMove = (moveEvent) => {
      const isMoveTouchEvent = moveEvent.type.startsWith('touch');
      const moveX = isMoveTouchEvent ? moveEvent.touches[0].clientX : moveEvent.clientX;
      const moveY = isMoveTouchEvent ? moveEvent.touches[0].clientY : moveEvent.clientY;

      let newElementState = {};
      if (action === 'drag') {
        newElementState = { ...element, x: initialX + (moveX - startX), y: initialY + (moveY - startY) };
      } else if (action === 'resize') {
        newElementState = {
          ...element,
          properties: {
            ...element.properties,
            width: Math.max(20, initialWidth + (moveX - startX)),
            height: Math.max(20, initialHeight + (moveY - startY)),
          },
        };
      }
      setElements((prev) => prev.map((el) => (el.id === element.id ? newElementState : el)));
    };

    const handleEnd = () => {
        if (isTouchEvent) {
            window.removeEventListener('touchmove', handleMove);
            window.removeEventListener('touchend', handleEnd);
        } else {
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('mouseup', handleEnd);
        }
    };

    if (isTouchEvent) {
        window.addEventListener('touchmove', handleMove, { passive: false });
        window.addEventListener('touchend', handleEnd);
    } else {
        window.addEventListener('mousemove', handleMove);
        window.addEventListener('mouseup', handleEnd);
    }
  };

  const renderElement = () => {
    const props = element.properties;
    switch (element.type) {
      case "text": return <p style={{ color: props.color, fontSize: `${props.fontSize}px`, margin: 0, width: '100%', height: '100%', userSelect: 'none' }}>{props.text}</p>;
      case "heading": return <h2 style={{ color: props.color, fontSize: `${props.fontSize}px`, margin: 0, width: '100%', height: '100%', userSelect: 'none' }}>{props.text}</h2>;
      case "button": return <button style={{ color: props.color, backgroundColor: props.backgroundColor, fontSize: `${props.fontSize}px`, border: "none", borderRadius: "4px", width: "100%", height: "100%", pointerEvents: 'none' }}>{props.text}</button>;
      case "input": return <input type="text" placeholder={props.text} style={{ color: props.color, backgroundColor: props.backgroundColor, fontSize: `${props.fontSize}px`, padding: "4px 6px", width: "100%", height: "100%", boxSizing: 'border-box' }} readOnly />;
      case "image": return <img src={props.src} alt="element" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: 'none' }} />;
      default: return null;
    }
  };

  return (
    <div
      className={`draggable-element ${isSelected ? 'selected' : ''}`}
      style={{ left: element.x, top: element.y, width: element.properties.width, height: element.properties.height }}
      onMouseDown={(e) => handleDragResizeStart(e, 'drag')}
      onTouchStart={(e) => handleDragResizeStart(e, 'drag')}
      onClick={(e) => { e.stopPropagation(); setSelected(element); }}
    >
      {renderElement()}
      {isSelected && (
        <div 
          className="resize-handle" 
          onMouseDown={(e) => handleDragResizeStart(e, 'resize')}
          onTouchStart={(e) => handleDragResizeStart(e, 'resize')}
        ></div>
      )}
    </div>
  );
};

export default DraggableElement;