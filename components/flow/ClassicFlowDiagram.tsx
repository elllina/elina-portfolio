import FlowNode from "./FlowNode";
import FlowArrow from "./FlowArrow";

const classicSteps = [
  "Idea / Opportunity",
  "Market Discovery",
  "Problem Validation",
  "Vision & Strategy",
  "Product Definition",
  "Prioritization",
  "UX & Solution Design",
  "Technical Planning",
  "Development",
  "Go-To-Market",
  "Launch",
  "Analytics",
  "Optimization",
  "Scaling",
];

const midpoint = Math.ceil(classicSteps.length / 2);
const leftSteps = classicSteps.slice(0, midpoint);
const rightSteps = classicSteps.slice(midpoint);

function StepColumn({ steps }: { steps: string[] }) {
  return (
    <div className="classic-flow__col">
      {steps.map((step, i) => (
        <div key={step} className="classic-flow__step">
          <FlowNode className="classic-flow__node">{step}</FlowNode>
          {i < steps.length - 1 && (
            <FlowArrow direction="down" className="classic-flow__arrow" />
          )}
        </div>
      ))}
    </div>
  );
}

export default function ClassicFlowDiagram() {
  return (
    <div className="flow-diagram flow-diagram--classic">
      <div className="classic-flow">
        <StepColumn steps={leftSteps} />
        <div className="classic-flow__bridge" aria-hidden>
          <FlowArrow direction="right" />
        </div>
        <StepColumn steps={rightSteps} />
      </div>
      <p className="classic-flow__loop font-mono">↺ Continuous improvement</p>
    </div>
  );
}
