
import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  MarkerType,
} from "reactflow";
import dagre from "@dagrejs/dagre";
import "reactflow/dist/style.css";

const NODE_WIDTH = 280;
const NODE_HEIGHT = 130;

function shorten(value, max = 64) {
  const text = String(value ?? "");
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function nodeColor(kind) {
  const value = String(kind).toLowerCase();

  if (value.includes("condition") || value.includes("branch")) return "#a78bfa";
  if (value.includes("loop")) return "#fbbf24";
  if (value.includes("return")) return "#4ade80";
  if (value.includes("function")) return "#f472b6";

  return "#38bdf8";
}

function edgeColor(kind) {
  const value = String(kind).toLowerCase();

  if (value.includes("branch")) return "#a78bfa";
  if (value.includes("loop")) return "#fbbf24";

  return "#38bdf8";
}

export default function LogicGraph({ graph }) {
  const { nodes, edges } = useMemo(() => {
    const sourceNodes = Array.isArray(graph?.nodes) ? graph.nodes : [];
    const sourceEdges = Array.isArray(graph?.edges) ? graph.edges : [];

    if (!sourceNodes.length) return { nodes: [], edges: [] };

    const layout = new dagre.graphlib.Graph({ multigraph: true });
    layout.setDefaultEdgeLabel(() => ({}));
    layout.setGraph({
      rankdir: "TB",
      nodesep: 55,
      ranksep: 90,
      edgesep: 25,
      marginx: 30,
      marginy: 30,
    });

    const ids = new Set();

    const flowNodes = sourceNodes.map((item, index) => {
      const id = String(item.id ?? item.node_id ?? `step-${index + 1}`);
      ids.add(id);

      const kind = String(item.kind ?? item.type ?? "execution");
      const color = nodeColor(kind);
      const line = item.line_number ?? item.line ?? "—";
      const code = item.code ?? item.label ?? item.name ?? `Step ${index + 1}`;

      const variables =
        item.variables && typeof item.variables === "object"
          ? Object.entries(item.variables)
              .slice(0, 4)
              .map(([key, value]) => `${key} = ${shorten(value, 35)}`)
              .join("\n")
          : "";

      const label = [
        `${kind.toUpperCase()} · Line ${line}`,
        shorten(code, 75),
        variables ? `Variables:\n${variables}` : "",
      ].filter(Boolean).join("\n");

      layout.setNode(id, { width: NODE_WIDTH, height: NODE_HEIGHT });

      return {
        id,
        position: { x: 0, y: 0 },
        data: { label },
        style: {
          width: NODE_WIDTH,
          minHeight: NODE_HEIGHT,
          padding: 14,
          whiteSpace: "pre-wrap",
          lineHeight: 1.5,
          borderRadius: 12,
          border: `1px solid ${color}`,
          borderLeft: `5px solid ${color}`,
          background: "#10172d",
          color: "#e2e8f0",
          fontSize: 12,
          boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
        },
      };
    });

    const validEdges = sourceEdges.filter((edge) => {
      const source = String(edge.source ?? edge.from ?? "");
      const target = String(edge.target ?? edge.to ?? "");
      return ids.has(source) && ids.has(target);
    });

    validEdges.forEach((edge, index) => {
      const source = String(edge.source ?? edge.from);
      const target = String(edge.target ?? edge.to);
      layout.setEdge(source, target, {}, `edge-${index}`);
    });

    dagre.layout(layout);

    const positionedNodes = flowNodes.map((node) => {
      const position = layout.node(node.id);

      return {
        ...node,
        position: {
          x: position.x - NODE_WIDTH / 2,
          y: position.y - NODE_HEIGHT / 2,
        },
      };
    });

    const flowEdges = validEdges.map((edge, index) => {
      const source = String(edge.source ?? edge.from);
      const target = String(edge.target ?? edge.to);
      const kind = String(edge.type ?? edge.kind ?? "execution");
      const color = edgeColor(kind);

      return {
        id: String(edge.id ?? `edge-${index + 1}`),
        source,
        target,
        type: "smoothstep",
        label: edge.label ?? edge.condition ?? "",
        animated: kind.toLowerCase().includes("branch") ||
          kind.toLowerCase().includes("loop_back"),
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color,
        },
        style: {
          stroke: color,
          strokeWidth: 2,
        },
        labelStyle: {
          fill: "#e2e8f0",
          fontSize: 11,
        },
        labelBgStyle: {
          fill: "#0b1124",
          fillOpacity: 0.95,
        },
      };
    });

    return { nodes: positionedNodes, edges: flowEdges };
  }, [graph]);

  if (!nodes.length) {
    return (
      <div className="flex min-h-[220px] items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#080d1c] p-6 text-center text-sm text-slate-400">
        Click “Understand My Code” to generate the program logic graph.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d1c]">
      <div className="h-[540px]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          minZoom={0.05}
          maxZoom={1.5}
          nodesDraggable
          nodesConnectable={false}
          elementsSelectable
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#334155" gap={22} />
          <Controls />
          <MiniMap
            pannable
            zoomable
            nodeColor={(node) => node.style?.borderLeft?.split(" ").pop() || "#38bdf8"}
            maskColor="rgba(5, 8, 22, 0.72)"
          />
        </ReactFlow>
      </div>

      <p className="border-t border-white/10 px-3 py-3 text-xs leading-relaxed text-slate-400">
        Nodes are arranged using their connections. Execution edges represent
        recorded step order; branch and loop edges may be inferred from source
        code rather than confirmed runtime paths.
      </p>
    </div>
  );
}
