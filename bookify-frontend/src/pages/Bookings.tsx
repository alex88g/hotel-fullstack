import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Card } from "../components/ui/Card";
import { Skeleton } from "../components/ui/Skeleton";

export const Bookings = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.get("/bookings");
      setBookings(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(); // IMPORTANT: Inside effect, returns void
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Bookings</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* ============================
            LOADING STATE (Skeletons)
        ============================ */}
        {loading &&
          [...Array(6)].map((_, i) => (
            <Card key={i}>
              <Skeleton height={22} />
              <Skeleton height={22} />
              <Skeleton height={22} />
              <Skeleton height={22} />
            </Card>
          ))}

        {/* ============================
            REAL BOOKING DATA
        ============================ */}
        {!loading &&
          bookings.map((b) => (
            <Card key={b.id}>
              <p>
                <strong>Customer:</strong>{" "}
                {b.customer?.fullName ?? "Unknown"}
              </p>

              <p>
                <strong>Room:</strong>{" "}
                {b.room?.number ?? "Unknown"}
              </p>

              <p>
                <strong>From:</strong>{" "}
                {new Date(b.from).toLocaleDateString()}
              </p>

              <p>
                <strong>To:</strong>{" "}
                {new Date(b.to).toLocaleDateString()}
              </p>
            </Card>
          ))}
      </div>
    </div>
  );
};
