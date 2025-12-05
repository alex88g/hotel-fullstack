export const Avatar = ({ name }: any) => (
  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
    {name.charAt(0)}
  </div>
);
