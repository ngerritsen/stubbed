type Props = {
  children: React.ReactNode;
};

const Card = ({ children }: Props) => (
  <div className="p-5 rounded-lg bg-surface border border-muted/15">
    {children}
  </div>
);

export default Card;
