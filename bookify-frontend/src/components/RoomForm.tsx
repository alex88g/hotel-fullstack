import { useEffect, useState } from "react";

interface Props {
  initial?: any;
  onSubmit: (data: any) => void;
  onClose: () => void;
}

export const RoomForm = ({ initial, onSubmit, onClose }: Props) => {
  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState(1);
  const [hotelId, setHotelId] = useState(1);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (initial) {
      setNumber(initial.number);
      setCapacity(initial.capacity);
      setHotelId(initial.hotelId);
      setImageUrl(initial.imageUrl || "");
    }
  }, [initial]);

  const handleSubmit = () =>
    onSubmit({
      number,
      capacity,
      hotelId,
      imageUrl,
    });

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96 shadow-airbnb">
        <h2 className="text-xl font-bold mb-4">
          {initial ? "Edit Room" : "Add Room"}
        </h2>

        <input
          className="w-full p-3 border rounded-lg mb-3"
          placeholder="Room number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <input
          className="w-full p-3 border rounded-lg mb-3"
          type="number"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(Number(e.target.value))}
        />

        <input
          className="w-full p-3 border rounded-lg mb-3"
          type="number"
          placeholder="Hotel ID"
          value={hotelId}
          onChange={(e) => setHotelId(Number(e.target.value))}
        />

        <input
          className="w-full p-3 border rounded-lg mb-3"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <div className="flex justify-end gap-3 mt-4">
          <button className="px-4 py-2 bg-gray-200 rounded-lg" onClick={onClose}>
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-rose-500 text-white rounded-lg"
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
