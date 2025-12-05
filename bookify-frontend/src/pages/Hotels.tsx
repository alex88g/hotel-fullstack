import { useEffect, useState } from "react";
import { api } from "../api/api";

import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { Skeleton } from "../components/ui/Skeleton";

import { HotelCard } from "../components/HotelCard";

export const Hotels = () => {
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [editing, setEditing] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await api.get("/hotels");

    const hotelsWithImages = res.data.map((h: any) => ({
      ...h,
      imageUrl:
        h.imageUrl ||
        `https://source.unsplash.com/600x400/?hotel,resort,${h.name}`,
    }));

    setHotels(hotelsWithImages);
    setLoading(false);
  };

  const create = async () => {
    await api.post("/hotels", {
      name,
      imageUrl,
    });

    setName("");
    setImageUrl("");
    load();
  };

  const update = async () => {
    await api.put(`/hotels/${editing.id}`, {
      name: editing.name,
      imageUrl: editing.imageUrl,
    });

    setModalOpen(false);
    load();
  };

  const remove = async (id: number) => {
    await api.delete(`/hotels/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h2 className="text-4xl font-bold mb-6">Hotels</h2>

      {/* CREATE FORM */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Input placeholder="Hotel name" value={name} onChange={setName} />
        <Input
          placeholder="Image URL"
          value={imageUrl}
          onChange={setImageUrl}
        />
        <Button text="Add Hotel" onClick={create} />
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={250} />
          ))}
        </div>
      )}

     {/* Actual content */}
{!loading && (
  <div className="grid grid-cols-3 gap-6">
    {hotels.map((hotel: any) => (
      <HotelCard
        key={hotel.id}
        hotel={hotel}
        onEdit={() => {
          setEditing(hotel);
          setModalOpen(true);
        }}
        onDelete={(id) => remove(id)}
      />
    ))}
  </div>
)}


      {/* EDIT MODAL */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-xl font-bold mb-4">Edit Hotel</h2>

        <Input
          placeholder="Hotel name"
          value={editing?.name || ""}
          onChange={(val) => setEditing({ ...editing, name: val })}
        />

        <Input
          placeholder="Image URL"
          value={editing?.imageUrl || ""}
          onChange={(val) => setEditing({ ...editing, imageUrl: val })}
        />

        <Button text="Save" onClick={update} className="mt-4" />
      </Modal>
    </div>
  );
};
