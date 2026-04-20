import { Link } from "react-router-dom";

export default function ErrorPage({ code, description, image }) {
  return (
    <div className="flex h-[90vh] items-center justify-center bg-white">
      <div className="text-center">

        {/* Gambar */}
        <img
          src={image}
          alt="error"
          className="mx-auto mb-6 w-64"
        />

        {/* Kode Error */}
        <h1 className="text-7xl font-extrabold text-green-500">
          {code}
        </h1>

        {/* Title */}
        <h2 className="mt-2 text-3xl font-semibold text-gray-800">
          Oops! Something went wrong
        </h2>

        {/* Description */}
        <p className="mt-3 text-gray-500 whitespace-pre-line">
          {description}
        </p>

        {/* Button */}
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-green-500 px-6 py-2 text-white hover:bg-green-600 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}