import FlowNode from "./FlowNode";
import FlowArrow from "./FlowArrow";

/** From vibe-workflow — Idea to MVP for Product Managers */
export default function VibeFlowDiagram() {
  return (
    <div className="flow-diagram flow-diagram--vibe">
      <p className="flow-diagram__vibe-title font-display font-extrabold text-ink">
        Workflow for Vibe Coding
      </p>
      <p className="flow-diagram__vibe-sub font-mono text-ink-soft">
        From Idea to MVP, for Product Managers
      </p>

      <div className="vibe-flow">
        {/* Row 1 — inputs merge into PRD chain */}
        <div className="vibe-flow__row vibe-flow__row--inputs">
          <div className="vibe-flow__fork">
            <FlowNode variant="input">Product Idea</FlowNode>
            <FlowNode variant="input">Design Inspiration</FlowNode>
            <div className="vibe-flow__merge" aria-hidden />
          </div>
          <FlowArrow direction="down" />
          <FlowNode>PRD Generation</FlowNode>
          <FlowArrow direction="down" />
          <FlowNode>Break into smaller PRDs</FlowNode>
          <FlowArrow direction="down" />
          <FlowNode>Choose your tool</FlowNode>
          <FlowArrow direction="down" />
          <FlowNode>Prompt and Iterate</FlowNode>
        </div>

        <div className="vibe-flow__bridge" aria-hidden>
          <div className="vibe-flow__bridge-line" />
        </div>

        {/* Row 2 — ship & handoff */}
        <div className="vibe-flow__row">
          <FlowNode>Deploy / Publish</FlowNode>
          <FlowArrow direction="down" />
          <FlowNode>User Testing</FlowNode>
          <FlowArrow direction="down" />
          <FlowNode>Review Results</FlowNode>
          <FlowArrow direction="down" />
          <FlowNode variant="output">Handover to Engineers</FlowNode>
        </div>
      </div>
    </div>
  );
}
