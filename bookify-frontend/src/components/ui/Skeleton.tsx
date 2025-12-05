export const Skeleton = ({ height = 20 }: { height?: number }) => {
  return (
    <div
      className="animate-pulse rounded-xl bg-gray-200"
      style={{ height }}
    ></div>
  );
};
