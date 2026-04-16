import Pills, { type statusType } from "../Pills/Pills";

interface StatusBarProps {
  type: statusType;
  pillText: number | string;
  handleClick: (type: statusType) => void;
}

const StatusBar = ({ type, pillText, handleClick }: StatusBarProps) => {
  return (
    <button
      onClick={() => handleClick(type)}
      className={`rounded-3xl bg-primary px-3 w-full py-2 flex justify-between ${type === "progress" ? "bg-primary" : type === "review" ? "bg-secondary" : type === "completed" ? "bg-tertiary" : null}`}
    >
      <div className="flex gap-1 justify-center items-center">
        <Pills pillText={pillText} />
        <span className="text-white text-sm">
          {type === "progress"
            ? "In Progress"
            : type === "review"
              ? "Under Review"
              : type === "completed"
                ? "Completed"
                : null}
        </span>
      </div>
      <div className="text-white">+</div>
    </button>
  );
};

export default StatusBar;
