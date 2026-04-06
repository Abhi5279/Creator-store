import React, { useContext, useEffect } from "react";
// import UserContext from "../context/UserContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { wishlist, loadWishlist } = useContext(UserContext);

  useEffect(() => {
    loadWishlist();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Wishlist</h1>

      {wishlist.length === 0 && (
        <p className="text-gray-500">No items in wishlist yet</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
        {wishlist.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
