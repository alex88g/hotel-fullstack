import { FiEdit2, FiTrash } from "react-icons/fi";

interface Props {
  room: any;
  onEdit: (room: any) => void;
  onDelete: (id: number) => void;
}

export const RoomCard = ({ room, onEdit, onDelete }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-airbnb p-4 w-[320px]">
      <img
        src={
          room.imageUrl ||
          `https://source.unsplash.com/600x400/?hotel-room,${room.number}`
        }
        className="w-full h-40 object-cover rounded-lg"
      />

      <h3 className="text-xl font-semibold mt-3">{room.number}</h3>

      <p className="text-gray-600 text-sm">
        Capacity: {room.capacity} <br />
        Hotel ID: {room.hotelId}
      </p>

      <div className="flex gap-3 mt-3 text-lg">
        <button
          onClick={() => onEdit(room)}
          className="text-blue-500 hover:text-blue-600"
        >
          <FiEdit2 />
        </button>
        <button
          onClick={() => onDelete(room.id)}
          className="text-red-500 hover:text-red-600"
        >
          <FiTrash />
        </button>
      </div>
    </div>
  );
};
