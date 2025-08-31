import React, { useEffect } from "react";
import { useDrag } from "react-dnd";

const SidebarItem = ({ type, label, closeSidebar }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "ELEMENT",
    item: { type },
    collect: (monitor) => {
        if (monitor.isDragging() && ('ontouchstart' in window || navigator.maxTouchPoints > 0)){
            closeSidebar();
        }
        return {
            isDragging: monitor.isDragging(),
        };
    },
  }));

  useEffect(() => {
    if (
        isDragging && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
    ) {
        closeSidebar();
    }
  },[isDragging, closeSidebar])

  return (
    <div
      ref={drag}
      className="sidebar-item"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {label}
    </div>
  );
};

const Sidebar = ({ showSidebar, closeSidebar }) => (
  <div className={`sidebar ${showSidebar ? "show" : ""}`}>
    <button className="sidebar-close-btn" onClick={closeSidebar}>&times;</button>
    <h3>Elements</h3>
    <SidebarItem type="text" label="Text" closeSidebar={closeSidebar} />
    <SidebarItem type="heading" label="Heading" closeSidebar={closeSidebar} />
    <SidebarItem type="button" label="Button" closeSidebar={closeSidebar} />
    <SidebarItem type="input" label="Input" closeSidebar={closeSidebar} />
    <SidebarItem type="image" label="Image" closeSidebar={closeSidebar} />
  </div>
);

export default Sidebar;