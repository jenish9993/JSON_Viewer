import { useState, memo } from "react";

function JsonNode({ value, level, nodeKey, isRoot }) {
  // 🔥 Toggle TRUE by default
  const [isOpen, setIsOpen] = useState(true);

  const isObject =
    typeof value === "object" && value !== null && !Array.isArray(value);
  const isArray = Array.isArray(value);

  const indent = { paddingLeft: level * 16 };

  const toggle = () => setIsOpen(!isOpen);

  // Primitive
  if (!isObject && !isArray) {
    return (
      <div style={indent}>
        {nodeKey && <span className="key">"{nodeKey}": </span>}
        <JsonValue value={value} />
      </div>
    );
  }

  // Empty
  if (
    (isObject && Object.keys(value).length === 0) ||
    (isArray && value.length === 0)
  ) {
    return (
      <div style={indent}>
        {nodeKey && <span className="key">"{nodeKey}": </span>}
        <span>{isArray ? "[]" : "{}"}</span>
      </div>
    );
  }

  return (
    <div style={indent}>
      {!isRoot && (
        <span onClick={toggle} className="toggle">
          {isOpen ? "▼ " : "▶ "}
        </span>
      )}

      {nodeKey && <span className="key">"{nodeKey}": </span>}
      <span>{isArray ? "[" : "{"}</span>

      {isOpen &&
        (isArray
          ? value.map((item, i) => (
              <JsonNode key={i} value={item} level={level + 1} />
            ))
          : Object.entries(value).map(([k, v]) => (
              <JsonNode
                key={k}
                nodeKey={k}
                value={v}
                level={level + 1}
              />
            )))}

      <div style={indent}>{isArray ? "]" : "}"}</div>
    </div>
  );
}

export default memo(JsonNode);

// -------- Value Renderer --------
function JsonValue({ value }) {
  if (value === null) return <span className="null">null</span>;

  if (typeof value === "string")
    return <span className="string">"{value}"</span>;

  if (typeof value === "number")
    return <span className="number">{value}</span>;

  if (typeof value === "boolean")
    return <span className="boolean">{value.toString()}</span>;

  return null;
}
