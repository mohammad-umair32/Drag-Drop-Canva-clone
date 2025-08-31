import React from "react";

const PropertiesPanel = ({ selected, elements, setElements, setSelected }) => {
  if (!selected) {
    return (
      <div
        className="properties"
        style={{ justifyContent: "center", alignItems: "center" }}
      >
        Select an element
      </div>
    );
  }

  const freshSelected = elements.find((el) => el.id === selected.id);
  if (!freshSelected) {
    setSelected(null);
    return (
      <div
        className="properties"
        style={{ justifyContent: "center", alignItems: "center" }}
      >
        Select an element
      </div>
    );
  }

  const updateProperty = (key, value) => {
    const updatedElements = elements.map((el) =>
      el.id === freshSelected.id
        ? { ...el, properties: { ...el.properties, [key]: value } }
        : el
    );
    setElements(updatedElements);
    setSelected(updatedElements.find((el) => el.id === freshSelected.id));
  };

  const deleteElement = () => {
    setElements((prev) => prev.filter((el) => el.id !== freshSelected.id));
    setSelected(null);
  };

  const hasProp = (propName) =>
    Object.prototype.hasOwnProperty.call(freshSelected.properties, propName);

  return (
    <div className="properties">
      <h3 className="properties-header">
        {freshSelected.type.charAt(0).toUpperCase() +
          freshSelected.type.slice(1)}{" "}
        Properties
      </h3>
      {hasProp("text") && (
        <div className="property-group">
          <label>Text:</label>
          <input
            type="text"
            value={freshSelected.properties.text}
            onChange={(e) => updateProperty("text", e.target.value)}
          />
        </div>
      )}
      {hasProp("color") && (
        <div className="property-group">
          <label>Text Color:</label>
          <input
            type="color"
            value={freshSelected.properties.color}
            onChange={(e) => updateProperty("color", e.target.value)}
          />
        </div>
      )}
      {hasProp("backgroundColor") && (
        <div className="property-group">
          <label>Background:</label>
          <input
            type="color"
            value={freshSelected.properties.backgroundColor}
            onChange={(e) => updateProperty("backgroundColor", e.target.value)}
          />
        </div>
      )}
      {hasProp("fontSize") && (
        <div className="property-group">
          <label>Font Size (px):</label>
          <input
            type="number"
            value={freshSelected.properties.fontSize}
            onChange={(e) => updateProperty("fontSize", Number(e.target.value))}
          />
        </div>
      )}
      {hasProp("width") && (
        <div className="property-group">
          <label>Width (px):</label>
          <input
            type="number"
            value={freshSelected.properties.width}
            onChange={(e) => updateProperty("width", Number(e.target.value))}
          />
        </div>
      )}
      {hasProp("height") && (
        <div className="property-group">
          <label>Height (px):</label>
          <input
            type="number"
            value={freshSelected.properties.height}
            onChange={(e) => updateProperty("height", Number(e.target.value))}
          />
        </div>
      )}
      {hasProp("src") && (
        <div className="property-group">
          <label>Image URL:</label>
          <input
            type="text"
            value={freshSelected.properties.src}
            onChange={(e) => updateProperty("src", e.target.value)}
          />
        </div>
      )}
      <button className="delete-button" onClick={deleteElement}>
        Delete Element
      </button>
    </div>
  );
};

export default PropertiesPanel;
