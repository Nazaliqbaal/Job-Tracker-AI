interface KanbanCardProps {
  title: string;
  company: string;
}

const KanbanCards = ({ title, company }: KanbanCardProps) => {
  return (
    <div className="bg-white px-4 py-2 shadow-sm rounded-2xl">
      <h3 className="text-sm text-black mb-3">{title}</h3>
      <p className="text-xs text-[#949399]">{company}</p>
    </div>
  );
};

export default KanbanCards;
