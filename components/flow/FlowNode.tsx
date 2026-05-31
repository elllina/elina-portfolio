import type { ReactNode } from "react";

type FlowNodeProps = {
  children: ReactNode;
  variant?: "default" | "input" | "output";
  className?: string;
};

export default function FlowNode({
  children,
  variant = "default",
  className = "",
}: FlowNodeProps) {
  return (
    <div
      className={`flow-node flow-node--${variant} ${className}`.trim()}
    >
      <span className="flow-node__text">{children}</span>
    </div>
  );
}
