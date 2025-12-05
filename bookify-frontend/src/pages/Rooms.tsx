import { useEffect, useState } from "react";
import { RoomsAPI } from "../api/api";

import { RoomCard } from "../components/RoomCard";
import { RoomForm } from "../components/RoomForm";

import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Skeleton } from "../components/ui/Skeleton";

export const Rooms = () => {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [hotelId, setHotelId] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [editing, setEditing] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const load = async () => {
    setLoading(true);

    const res = await RoomsAPI.getAll();

    // 🔥 Viktig fix → använd databild om den finns
    const withImages = res.data.map((r: any) => ({
      ...r,
      imageUrl:
        r.imageUrl ||
        `https://source.unsplash.com/600x400/?hotel-room,${r.number}`,
    }));

    setRooms(withImages);
    setLoading(false);
  };

  const create = async () => {
    await RoomsAPI.create({
      number,
      capacity: Number(capacity),
      hotelId: Number(hotelId),
      imageUrl: imageUrl, // 🔥 SKICKA MED BILD
    });

    setNumber("");
    setCapacity("");
    setHotelId("");
    setImageUrl("");

    load();
  };

  const update = async (data: any) => {
    await RoomsAPI.update(editing.id, data);
    setModalOpen(false);
    load();
  };

  const remove = async (id: number) => {
    await RoomsAPI.delete(id);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h2 className="text-4xl font-bold mb-6">Rooms</h2>

      {/* CREATE FORM */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Input placeholder="Room Number" value={number} onChange={setNumber} />
        <Input placeholder="Capacity" value={capacity} onChange={setCapacity} />
        <Input placeholder="Hotel ID" value={hotelId} onChange={setHotelId} />
        <Input placeholder="Image URL" value={imageUrl} onChange={setImageUrl} />

        <Button text="Add Room" onClick={create} />
      </div>

      {/* LOADING */}
      {loading && (
        <div className="grid grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={150} />
          ))}
        </div>
      )}

      {/* LIST */}
      {!loading && (
        <div className="grid grid-cols-3 gap-6">
          {rooms.map((room: any) => (
            <RoomCard
              key={room.id}
              room={room}
              onEdit={(r) => {
                setEditing(r);
                setModalOpen(true);
              }}
              onDelete={remove}
            />
          ))}
        </div>
      )}

      {/* EDIT MODAL */}
      {modalOpen && (
        <RoomForm
          initial={editing}
          onSubmit={update}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};
