export type statusType = "progress" | "review" | "completed";

interface PillsProps {
  pillText: string | number;
  type?: statusType;
}

const Pills = ({ pillText, type = "progress" }: PillsProps) => {
  return (
    <div
      className={`bg-[#fbfffb] text-sm px-2 py rounded-4xl ${type === "progress" ? "text-primary" : type === "review" ? "text-secondary" : type === "completed" ? "text-tertiary" : null} `}
    >
      {pillText}
    </div>
  );
};

export default Pills;
