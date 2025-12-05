import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export const Customers = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  const loadCustomers = async () => {
    const res = await api.get("/customers");
    setCustomers(res.data);
    setLoading(false);
  };

  const createCustomer = async () => {
    if (!newName.trim()) return alert("Enter a valid name");

    await api.post("/customers", { fullName: newName });
    setNewName("");
    loadCustomers();
  };

  const deleteCustomer = async (id: number) => {
    await api.delete(`/customers/${id}`);
    loadCustomers();
  };

  // ✅ FIXED useEffect (no promise returned)
  useEffect(() => {
    loadCustomers(); 
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Customers</h2>

      {/* Add new customer */}
      <div className="mb-6 flex gap-4">
        <Input
          value={newName}
          onChange={setNewName}
          placeholder="Customer name"
          className="w-60"
        />

        <Button text="Add Customer" onClick={createCustomer} />
      </div>

      {/* Loading */}
      {loading && <p className="text-gray-400 animate-pulse">Loading...</p>}

      {/* Empty state */}
      {!loading && customers.length === 0 && (
        <p className="text-gray-500 italic">No customers yet.</p>
      )}

      {/* Customers list */}
      <div className="grid grid-cols-3 gap-6">
        {customers.map((c) => (
          <Card key={c.id} className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">{c.fullName}</h3>
              <p className="text-gray-400 text-sm">ID: {c.id}</p>
            </div>

            <Button
              text="Delete"
              variant="danger"
              onClick={() => deleteCustomer(c.id)}
            />
          </Card>
        ))}
      </div>
    </div>
  );
};
