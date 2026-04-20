import PageHeader from "../components/PageHeader";
import {
  FaShoppingCart,
  FaTruck,
  FaBan,
  FaDollarSign,
  FaUsers,
} from "react-icons/fa";

export default function Dashboard() {
  return (
    <div>
      <PageHeader title="Dashboard" breadcrumb={["Dashboard", "Order List"]}>
        <button className="rounded-lg bg-green-500 px-4 py-2 text-white">
          Add Button
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 md:grid-cols-5">
        <div className="flex items-center space-x-5 rounded-lg bg-white p-4 shadow-md">
          <div className="rounded-full bg-green-500 p-4">
            <FaShoppingCart className="text-3xl text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold">75</span>
            <span className="text-gray-400">Total Orders</span>
          </div>
        </div>

        <div className="flex items-center space-x-5 rounded-lg bg-white p-4 shadow-md">
          <div className="rounded-full bg-blue-500 p-4">
            <FaTruck className="text-3xl text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold">175</span>
            <span className="text-gray-400">Total Delivered</span>
          </div>
        </div>

        <div className="flex items-center space-x-5 rounded-lg bg-white p-4 shadow-md">
          <div className="rounded-full bg-red-400 p-4">
            <FaBan className="text-3xl text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold">40</span>
            <span className="text-gray-400">Total Canceled</span>
          </div>
        </div>

        <div className="flex items-center space-x-5 rounded-lg bg-white p-4 shadow-md">
          <div className="rounded-full bg-yellow-400 p-4">
            <FaDollarSign className="text-3xl text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold">Rp.128</span>
            <span className="text-gray-400">Total Revenue</span>
          </div>
        </div>

        <div className="flex items-center space-x-5 rounded-lg bg-white p-4 shadow-md">
          <div className="rounded-full bg-purple-500 p-4">
            <FaUsers className="text-3xl text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold">89</span>
            <span className="text-gray-400">Total Customers</span>
          </div>
        </div>
      </div>
    </div>
  );
}