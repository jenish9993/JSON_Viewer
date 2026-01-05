import JsonNode from "./JsonNode";

export default function JsonViewer({ data }) {
  return (
    <div className="viewer">
      <JsonNode value={data} level={0} isRoot />
    </div>
  );
}

