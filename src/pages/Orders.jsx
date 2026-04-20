import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { orders } from "../data/orders";

export default function Orders() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader title="Order" breadcrumb={["Dashboard", "Order List"]}>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-md bg-green-500 px-4 py-2 text-white"
        >
          Add Orders
        </button>
      </PageHeader>

      {/* TABLE */}
      <div className="p-5">
        <div className="rounded-lg bg-white p-6 shadow-md">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Status</th>
                <th>Total Price</th>
                <th>Order Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.orderId}>
                  <td>{o.orderId}</td>
                  <td>{o.customerName}</td>
                  <td>{o.status}</td>
                  <td>{o.totalPrice}</td>
                  <td>{o.orderDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="w-[400px] rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Add Order</h2>

            <input className="mb-2 w-full border p-2" placeholder="Order ID" />
            <input className="mb-2 w-full border p-2" placeholder="Customer Name" />
            <input className="mb-2 w-full border p-2" placeholder="Status" />
            <input className="mb-2 w-full border p-2" placeholder="Total Price" />
            <input className="mb-4 w-full border p-2" placeholder="Order Date" />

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