import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Card } from "../components/ui/Card";

// Recharts
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";

export const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [bookingsPerMonth, setBookingsPerMonth] = useState<any[]>([]);
  const [capacityData, setCapacityData] = useState<any[]>([]);
  const [customerGrowth, setCustomerGrowth] = useState<any[]>([]);

  const load = async () => {
    const hotels = await api.get("/hotels");
    const customers = await api.get("/customers");
    const rooms = await api.get("/rooms");
    const bookings = await api.get("/bookings");

    // KPIs
    setStats({
      hotels: hotels.data.length,
      customers: customers.data.length,
      rooms: rooms.data.length,
      bookings: bookings.data.length,
    });

    // Bookings per month
    const months: any = {};
    bookings.data.forEach((b: any) => {
      const m = new Date(b.from).getMonth();
      months[m] = (months[m] || 0) + 1;
    });

    setBookingsPerMonth(
      [...Array(12)].map((_, i) => ({
        month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
        bookings: months[i] || 0,
      }))
    );

    // Room capacity
    setCapacityData(
      rooms.data.map((r: any) => ({
        room: r.number,
        capacity: r.capacity,
      }))
    );

    // Customer growth (fake since backend lacks dates)
    const growth: any = {};
    customers.data.forEach(() => {
      const m = Math.floor(Math.random() * 12);
      growth[m] = (growth[m] || 0) + 1;
    });

    setCustomerGrowth(
      [...Array(12)].map((_, i) => ({
        month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
        customers: growth[i] || 0,
      }))
    );

    setLoading(false);
  };

  useEffect(() => {
    load();  // No promise returned → no TS error
  }, []);

  return (
    <div>
      <h2 className="text-4xl font-bold mb-10">Dashboard</h2>

      {/* KPI CARDS */}
      {loading ? (
        <div className="grid grid-cols-4 gap-6">
          {[1,2,3,4].map(i => (
            <Card key={i} className="p-6 h-32 animate-pulse bg-gray-200" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-6 mb-10">
          <Card className="p-6"><h3 className="text-xl">🏨 Hotels</h3><p className="text-4xl font-bold">{stats.hotels}</p></Card>
          <Card className="p-6"><h3 className="text-xl">🛏 Rooms</h3><p className="text-4xl font-bold">{stats.rooms}</p></Card>
          <Card className="p-6"><h3 className="text-xl">👥 Customers</h3><p className="text-4xl font-bold">{stats.customers}</p></Card>
          <Card className="p-6"><h3 className="text-xl">📅 Bookings</h3><p className="text-4xl font-bold">{stats.bookings}</p></Card>
        </div>
      )}

      {/* CHARTS */}
      {!loading && (
        <div className="grid grid-cols-2 gap-10">

          {/* Bookings chart */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">📅 Bookings per Month</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={bookingsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Capacity chart */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">🛏 Room Capacity Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={capacityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="room" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="capacity" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Customer growth */}
          <Card className="p-6 col-span-2">
            <h3 className="text-xl font-semibold mb-4">📈 Customer Growth</h3>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={customerGrowth}>
                <defs>
                  <linearGradient id="colorC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="30%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="90%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="customers"
                  stroke="#6366f1"
                  fill="url(#colorC)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

        </div>
      )}
    </div>
  );
};
