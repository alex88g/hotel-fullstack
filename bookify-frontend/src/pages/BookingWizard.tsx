import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

export const Wizard = () => {
  const [step, setStep] = useState(1);

  const [customers, setCustomers] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);

  const [customerId, setCustomerId] = useState("");
  const [roomId, setRoomId] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [loading, setLoading] = useState(true);

  const load = async () => {
    const c = await api.get("/customers");
    const r = await api.get("/rooms");
    setCustomers(c.data);
    setRooms(r.data);
    setLoading(false);
  };

  const book = async () => {
    await api.post("/bookings", {
      customerId: Number(customerId),
      roomId: Number(roomId),
      from,
      to,
    });

    alert("Booking created!");
  };

  // ✅ FIX: React useEffect must NOT directly return a Promise
  useEffect(() => {
    load(); // wrapped so it returns void
  }, []);

  return (
    <div>
      <h2 className="text-4xl font-bold mb-6">Booking Wizard</h2>

      <Card className="p-6">
        {/* ------------------------ */}
        {/* LOADING SKELETON */}
        {/* ------------------------ */}
        {loading && (
          <p className="animate-pulse text-gray-400">Loading wizard...</p>
        )}

        {!loading && (
          <>
            {/* STEP 1 — Customer */}
            {step === 1 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Select Customer</h3>

                <select
                  className="p-3 border rounded-xl w-full mb-4"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                >
                  <option value="">Choose customer...</option>
                  {customers.map((c: any) => (
                    <option key={c.id} value={c.id}>
                      {c.fullName}
                    </option>
                  ))}
                </select>

                <Button
                  text="Next"
                  onClick={() => {
                    if (!customerId) return alert("Select a customer first.");
                    setStep(2);
                  }}
                />
              </div>
            )}

            {/* STEP 2 — Room */}
            {step === 2 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Select Room</h3>

                <select
                  className="p-3 border rounded-xl w-full mb-4"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                >
                  <option value="">Choose room...</option>
                  {rooms.map((r: any) => (
                    <option key={r.id} value={r.id}>
                      {r.number} — Capacity: {r.capacity}
                    </option>
                  ))}
                </select>

                <div className="flex justify-between">
                  <Button
                    text="Back"
                    variant="secondary"
                    onClick={() => setStep(1)}
                  />
                  <Button
                    text="Next"
                    onClick={() => {
                      if (!roomId) return alert("Select a room first.");
                      setStep(3);
                    }}
                  />
                </div>
              </div>
            )}

            {/* STEP 3 — Dates */}
            {step === 3 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Pick Dates</h3>

                <Input
                  value={from}
                  onChange={setFrom}
                  placeholder="From (YYYY-MM-DD)"
                  type="date"
                />
                <Input
                  value={to}
                  onChange={setTo}
                  placeholder="To (YYYY-MM-DD)"
                  type="date"
                  className="mt-4"
                />

                <div className="flex justify-between mt-6">
                  <Button
                    text="Back"
                    variant="secondary"
                    onClick={() => setStep(2)}
                  />
                  <Button
                    text="Finish"
                    onClick={() => {
                      if (!from || !to)
                        return alert("Please fill out both dates.");
                      book();
                    }}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
};
