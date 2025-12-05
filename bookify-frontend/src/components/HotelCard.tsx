import { FiEdit2, FiTrash } from "react-icons/fi";

interface HotelCardProps {
  hotel: {
    id: number;
    name: string;
    imageUrl?: string;
  };
  onEdit: (hotel: any) => void;
  onDelete: (id: number) => void;
}

export const HotelCard = ({ hotel, onEdit, onDelete }: HotelCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-airbnb p-4 w-[320px]">
      <img
        src={
          hotel.imageUrl ||
          `https://source.unsplash.com/600x400/?hotel,resort,${hotel.name}`
        }
        className="w-full h-40 object-cover rounded-lg"
      />

      <h3 className="text-xl font-semibold mt-3">{hotel.name}</h3>

      <div className="flex gap-3 mt-3 text-lg">
        <button
          onClick={() => onEdit(hotel)}
          className="text-blue-500 hover:text-blue-600"
        >
          <FiEdit2 />
        </button>

        <button
          onClick={() => onDelete(hotel.id)}
          className="text-red-500 hover:text-red-600"
        >
          <FiTrash />
        </button>
      </div>
    </div>
  );
};
