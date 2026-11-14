import React from "react";

type Props = {
  children: React.ReactNode;
};

const Notice = ({ children }: Props) => (
  <div className="p-6 border-uncommon">{children}</div>
);

export default Notice;
