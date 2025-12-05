export const Modal = ({ open, onClose, children }: any) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 shadow-xl w-[400px] animate-fade">
        {children}

        <button
          onClick={onClose}
          className="mt-6 text-gray-500 hover:text-gray-700"
        >
          Close
        </button>
      </div>
    </div>
  );
};
