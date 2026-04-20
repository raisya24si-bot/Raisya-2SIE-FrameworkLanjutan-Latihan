import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { customers } from "../data/customers";

export default function Customers() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader title="Customer" breadcrumb={["Dashboard", "Customer List"]}>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-md bg-green-500 px-4 py-2 text-white"
        >
          Add Customer
        </button>
      </PageHeader>

      {/* TABLE */}
      <div className="p-5">
        <div className="rounded-lg bg-white p-6 shadow-md">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th>Customer ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Loyalty</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.customerId}>
                  <td>{c.customerId}</td>
                  <td>{c.customerName}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.loyalty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="w-[400px] rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Add Customer</h2>

            <input className="mb-2 w-full border p-2" placeholder="Customer ID" />
            <input className="mb-2 w-full border p-2" placeholder="Customer Name" />
            <input className="mb-2 w-full border p-2" placeholder="Email" />
            <input className="mb-2 w-full border p-2" placeholder="Phone" />
            <input className="mb-4 w-full border p-2" placeholder="Loyalty" />

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-green-500 text-white rounded">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}