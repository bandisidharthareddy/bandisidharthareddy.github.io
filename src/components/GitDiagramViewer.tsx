import { useEffect, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  BaseEdge,
  EdgeLabelRenderer,
  Handle,
  Position,
  getBezierPath,
  useReactFlow,
  type NodeProps,
  type EdgeProps,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ExternalLink, FileCode2, GitBranch, Layers, X } from 'lucide-react';
import {
  LAYER_META,
  PROJECT_ARCHITECTURES,
  type ArchLayer,
  type ArchNodeSpec,
} from '../data/projectArchitectures';

interface GambitNodeData extends Record<string, unknown> {
  spec: ArchNodeSpec;
  isSelected: boolean;
}

function GambitArchNode({ data }: NodeProps<Node<GambitNodeData>>) {
  const { spec, isSelected } = data;
  const meta = LAYER_META[spec.layer];

  return (
    <div
      className={`group relative w-[212px] cursor-pointer rounded-md border bg-[#0e0e13]/96 p-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.85)] transition-all duration-200 ${
        isSelected
          ? 'border-[#FF007F] shadow-[0_0_22px_rgba(255,0,127,0.45)]'
          : 'border-[#F2EFE9]/15 hover:border-[#FF007F]/80'
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-[#09090b] !bg-[#8A2BE2]"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-[#09090b] !bg-[#FF007F]"
      />

      <div
        className="mb-1.5 flex items-center justify-between border-b pb-1 font-mono-tech text-[8.5px] uppercase tracking-[0.14em]"
        style={{ borderColor: 'rgba(242,239,233,0.08)' }}
      >
        <span
          className="rounded-sm px-1.5 py-0.5 font-semibold"
          style={{ color: meta.accent, backgroundColor: meta.bg, border: `1px solid ${meta.border}` }}
        >
          {meta.badge}
        </span>
        <span className="text-[#9A9690]">{spec.files.length} files</span>
      </div>

      <div className="font-display text-base font-bold uppercase leading-tight text-[#F2EFE9] group-hover:text-[#FF007F]">
        {spec.label}
      </div>
      <div className="mt-0.5 truncate font-mono-tech text-[9.5px] text-[#C8A96A]">
        {spec.subtitle}
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-[#F2EFE9]/8 pt-1.5 font-mono-tech text-[8.5px] text-[#9A9690]">
        <span className="truncate">{spec.files[0]}</span>
        <span className="ml-1.5 shrink-0 text-[#FF007F]">INSPECT →</span>
      </div>
    </div>
  );
}

interface GambitEdgeData extends Record<string, unknown> {
  tone: 'magenta' | 'violet';
  label?: string;
}

function GambitAnimatedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<Edge<GambitEdgeData>>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const stroke = data?.tone === 'violet' ? '#8A2BE2' : '#FF007F';

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        className="gambit-flow-edge"
        style={{
          stroke,
          strokeWidth: 2,
          strokeDasharray: '6 5',
          filter: `drop-shadow(0 0 5px ${stroke})`,
        }}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'none',
            }}
            className="rounded border border-[#F2EFE9]/15 bg-[#09090b]/92 px-1.5 py-0.5 font-mono-tech text-[8px] uppercase tracking-[0.12em] text-[#DCD8D0]"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

function renderInlineCodeText(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code
        key={idx}
        className="mx-0.5 rounded bg-[#18181f] px-1.5 py-0.5 font-mono-tech text-[11px] text-[#C8A96A]"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

const nodeTypes = { gambitNode: GambitArchNode };
const edgeTypes = { gambitEdge: GambitAnimatedEdge };

/** Automatically refits ReactFlow viewport cleanly whenever project or right inspector panel changes. */
function FitViewSync({ depsKey }: { depsKey: string }) {
  const { fitView } = useReactFlow();
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      void fitView({ padding: 0.14, duration: 220 });
    });
    const t = window.setTimeout(() => {
      void fitView({ padding: 0.14, duration: 180 });
    }, 240);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(t);
    };
  }, [depsKey, fitView]);
  return null;
}

interface GitDiagramViewerProps {
  projectId: string;
}

/**
 * Interactive GitDiagram Architecture Viewer:
 * - Clean docked responsive layout (React Flow on left/top, Node Inspector docked side-by-side
 *   on md+ / bottom sheet on < md) so clicking a node NEVER obscures the flowchart.
 */
export function GitDiagramViewer({ projectId }: GitDiagramViewerProps) {
  const arch = PROJECT_ARCHITECTURES[projectId];
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
    arch?.nodes[1]?.id || arch?.nodes[0]?.id || null,
  );

  const selectedSpec = useMemo(
    () => arch?.nodes.find((n) => n.id === selectedNodeId) || null,
    [arch, selectedNodeId],
  );

  const nodes = useMemo<Node<GambitNodeData>[]>(() => {
    if (!arch) return [];
    return arch.nodes.map((spec) => ({
      id: spec.id,
      type: 'gambitNode',
      position: { x: spec.x, y: spec.y },
      data: { spec, isSelected: spec.id === selectedNodeId },
      draggable: true,
    }));
  }, [arch, selectedNodeId]);

  const edges = useMemo<Edge<GambitEdgeData>[]>(() => {
    if (!arch) return [];
    return arch.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      type: 'gambitEdge',
      data: { tone: e.tone, label: e.label },
    }));
  }, [arch]);

  if (!arch) return null;

  const layersOrder: ArchLayer[] = ['input', 'logic', 'backend', 'output'];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#C8A96A]/35 bg-[#09090b]">
      {/* Header Legend + Non-Wrapping GitDiagram CTA */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EFE9]/10 bg-[#0d0d11] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {layersOrder.map((layerKey) => {
            const meta = LAYER_META[layerKey];
            return (
              <span
                key={layerKey}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.12em]"
                style={{
                  color: meta.accent,
                  borderColor: meta.border,
                  backgroundColor: meta.bg,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: meta.accent }}
                />
                {meta.title}
              </span>
            );
          })}
        </div>

        <a
          href={arch.gitdiagramUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor="INSPECT"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[#FF007F]/55 bg-[#FF007F]/16 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2EFE9] transition-colors hover:bg-[#FF007F] hover:text-[#070609]"
        >
          <GitBranch className="h-3 w-3 shrink-0" />
          <span>Open in GitDiagram</span>
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
      </div>

      {/* Docked Flex Split: Flowchart Canvas + Non-Occluding Side (lg+) / Bottom (<lg) Inspector */}
      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        <div className="relative min-h-[250px] flex-1" data-cursor="DRAG">
          <ReactFlow
            key={projectId}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onPaneClick={() => setSelectedNodeId(null)}
            fitView
            fitViewOptions={{ padding: 0.14 }}
            proOptions={{ hideAttribution: true }}
            minZoom={0.35}
            maxZoom={1.6}
            className="bg-[#09090b]"
          >
            <FitViewSync depsKey={`${projectId}-${Boolean(selectedSpec)}`} />
            <Background color="#27272a" gap={18} size={1.1} />
            <Controls
              showInteractive={false}
              className="!border-[#C8A96A]/30 !bg-[#121216] !shadow-lg [&>button]:!border-[#F2EFE9]/10 [&>button]:!bg-[#121216] [&>button]:!text-[#F2EFE9]"
            />
          </ReactFlow>
        </div>

        {selectedSpec && (
          <aside className="flex max-h-[230px] shrink-0 flex-col overflow-hidden border-t border-[#C8A96A]/25 bg-[#0c0c11] lg:max-h-none lg:w-[320px] lg:border-l lg:border-t-0">
            <div className="flex items-start justify-between gap-2 border-b border-[#F2EFE9]/10 px-4 py-3">
              <div>
                <span
                  className="inline-block rounded px-1.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.14em]"
                  style={{
                    color: LAYER_META[selectedSpec.layer].accent,
                    backgroundColor: LAYER_META[selectedSpec.layer].bg,
                    border: `1px solid ${LAYER_META[selectedSpec.layer].border}`,
                  }}
                >
                  {LAYER_META[selectedSpec.layer].title}
                </span>
                <h4 className="mt-1.5 font-display text-xl font-bold uppercase leading-tight text-[#F2EFE9]">
                  {selectedSpec.label}
                </h4>
                <div className="font-mono-tech text-[10px] text-[#C8A96A]">
                  {selectedSpec.subtitle}
                </div>
              </div>
              <button
                onClick={() => setSelectedNodeId(null)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#F2EFE9]/15 bg-[#121216] text-[#DCD8D0] hover:border-[#FF007F] hover:text-[#FF007F]"
                aria-label="Close module inspector"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              <div>
                <div className="mb-1.5 flex items-center gap-1.5 font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#FF007F]">
                  <Layers className="h-3 w-3" />
                  Module Role
                </div>
                <p className="text-[13px] leading-relaxed text-[#DCD8D0]">
                  {renderInlineCodeText(selectedSpec.explanation)}
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-1.5 font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-[#C8A96A]">
                  <FileCode2 className="h-3 w-3" />
                  Exact Repository Files ({selectedSpec.files.length})
                </div>
                <div className="space-y-1.5">
                  {selectedSpec.files.map((filePath) => (
                    <a
                      key={filePath}
                      href={`${arch.githubBaseUrl}/${filePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-2 rounded border border-[#F2EFE9]/10 bg-[#121216] px-2.5 py-1.5 font-mono-tech text-[10.5px] text-[#F2EFE9] transition-colors hover:border-[#FF007F]/60 hover:text-[#FF007F]"
                    >
                      <span className="truncate">{filePath}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-60 group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
