import React from "react";

type Props = {
  children: React.ReactNode;
};

const Notice = ({ children }: Props) => (
  <div
    role="alert"
    className="p-5 mb-4 rounded-lg bg-surface border border-danger flex flex-wrap items-center gap-4"
  >
    {children}
  </div>
);

export default Notice;
