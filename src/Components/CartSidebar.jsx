import React, { useEffect } from "react";
import { ShoppingCart, ChevronRight, Trash2 } from "lucide-react";
import {
  useGetCartByUserIdQuery,
  useRemoveFromCartMutation,
} from "../redux/service/cartApi";

function CartSidebar({ onClose }) {
  const userId = localStorage.getItem("seclob-userId");

  const { data, isLoading, isError } = useGetCartByUserIdQuery(userId, {
    skip: !userId,
  });

  const [removeFromCart] = useRemoveFromCartMutation(); // <-- hook

  useEffect(() => {
    console.log("usr cart", data);
  }, [data]);

  const handleRemove = async (productId) => {
    try {
      await removeFromCart({ productId, userId }).unwrap();
      console.log("Removed from cart:", productId);
    } catch (err) {
      console.error("Error removing from cart:", err);
    }
  };

  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 flex flex-col">
      {/* Header */}
      <div className="bg-[#003F62] text-white p-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white rounded-full">
            <ShoppingCart size={24} color="black" />
          </div>
          <h2 className="text-lg font-semibold">Cart</h2>
        </div>
        <button
          onClick={onClose}
          className="text-white font-bold text-xl cursor-pointer"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Cart items */}
      <div className="flex-grow p-4 overflow-y-auto">
        {isLoading && <p>Loading cart...</p>}
        {isError && <p>Error loading cart!</p>}
        {!isLoading && !isError && data?.data?.items?.length === 0 && (
          <p className="text-gray-500">Your cart is empty</p>
        )}

        {!isLoading &&
          !isError &&
          data?.data?.items?.map((item) => {
            const product = item.productId;
            const variant = product.variants[0];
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
                  <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                </div>

                {/* Remove Button */}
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

export default CartSidebar;
