type FlowArrowProps = {
  direction?: "down" | "right" | "merge-down";
  className?: string;
};

export default function FlowArrow({
  direction = "down",
  className = "",
}: FlowArrowProps) {
  return (
    <div
      className={`flow-arrow flow-arrow--${direction} ${className}`.trim()}
      aria-hidden
    >
      {direction === "right" ? (
        <svg viewBox="0 0 24 12" className="flow-arrow__svg">
          <path
            d="M2 6h16M14 2l6 4-6 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 12 24" className="flow-arrow__svg">
          <path
            d="M6 2v16M2 14l4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
