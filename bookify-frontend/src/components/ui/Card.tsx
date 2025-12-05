export const Card = ({ children, className = "" }: any) => {
  return (
    <div
      className={`bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-6 ${className}`}
    >
      {children}
    </div>
  );
};
