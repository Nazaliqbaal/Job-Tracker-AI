import React from "react";

interface KanbanColumnProps {
  children: React.ReactNode;
}

const KanbanColumn = ({ children }: KanbanColumnProps) => {
  return (
    <div className="bg-background px-2 rounded-md  py-2 flex flex-col gap-4 h-screen flex-1">
      {children}
    </div>
  );
};

export default KanbanColumn;
