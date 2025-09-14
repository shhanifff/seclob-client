import React, { useEffect } from "react";
import { Heart, ChevronRight, Trash2 } from "lucide-react";
import { useGetWishlistByUserIdQuery, useRemoveFromWishlistMutation } from "../redux/service/wishlistApi";

function WishlistSidebar({ onClose }) {
  const userId = localStorage.getItem("seclob-userId");

  const { data, isLoading, isError } = useGetWishlistByUserIdQuery(userId, {
    skip: !userId,
  });

  
  const [removeFromWishlist] = useRemoveFromWishlistMutation();

  useEffect(() => {
    console.log("Wishlist data:", data);
  }, [data]);

  const handleRemove = async (productId) => {
    try {
      const res=await removeFromWishlist({ userId, productId }).unwrap();
      console.log("Removed from wishlist:", productId);
      console.log("response",res)
    } catch (err) {
      console.error("Error removing wishlist item:", err);
    }
  };

  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 flex flex-col">
      {/* Header */}
      <div className="bg-[#003F62] text-white p-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white rounded-full">
            <Heart size={24} color="black" />
          </div>
          <h2 className="text-lg font-semibold">Wishlist</h2>
        </div>
        <button
          onClick={onClose}
          className="text-white font-bold text-xl cursor-pointer"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Wishlist items */}
      <div className="flex-grow p-4 overflow-y-auto">
        {isLoading && <p>Loading wishlist...</p>}
        {isError && <p>Error loading wishlist!</p>}
        {!isLoading &&
          !isError &&
          (!data?.data?.items || data.data.items.length === 0) && (
            <p className="text-gray-500">Your wishlist is empty</p>
          )}

        {!isLoading &&
          !isError &&
          data?.data?.items?.map((item) => {
            const product = item.productId;
            const variant = product.variants[0]; // first variant
            return (
              <div
                key={item._id}
                className="flex items-center justify-between space-x-3 p-3 border-b"
              >
                {/* Small Image */}
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-16 h-16 object-cover rounded"
                />

                {/* Product Info */}
                <div className="flex flex-col flex-1">
                  <h3 className="font-medium text-sm">{product.title}</h3>
                  <p className="text-sm text-gray-600">
                    Price: ${variant.price}
                  </p>
                </div>

                <button
                  onClick={() => handleRemove(product._id)}
                  className="p-2 bg-red-100 rounded hover:bg-red-200"
                >
                  <Trash2 size={16} color="red" />
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default WishlistSidebar;
