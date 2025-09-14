// import { useParams } from "react-router-dom";
// import { useProductByIdQuery } from "../redux/service/productApi";
// import { useEffect, useState } from "react";
// import { Heart } from "lucide-react";
// import { useAddToCartMutation } from "../redux/service/cartApi";
// import { useAddToWishlistMutation } from "../redux/service/wishlistApi";

// function ProductDetails() {
//   const userId = localStorage.getItem("seclob-userId");
//   const [addToWishlist] = useAddToWishlistMutation();
//   const { id } = useParams();
//   const { data, isLoading, isError } = useProductByIdQuery(id);
//   const [addToCart] = useAddToCartMutation();
//   const [selectedRam, setSelectedRam] = useState("");

//   useEffect(() => {
//     if (data?.data?.variants.length > 0) {
//       setSelectedRam(data.data.variants[0].ram);
//     }
//   }, [data]);

//   if (isLoading) return <p>Loading product...</p>;
//   if (isError) return <p>Error fetching product!</p>;

//   const handlCart = async (id) => {
//     if (!userId) {
//       alert("Please login first!");
//       return;
//     }

//     try {
//       console.log("cart product id ", id);
//       const res = await addToCart({ productId: id, userId, qty: 1 }).unwrap();
//       console.log("Added to cart successfully", res);
//     } catch (err) {
//       console.log("Error adding to cart:", err);
//     }
//   };

//   const handleWishlist = async (id) => {
//     if (!userId) {
//       alert("Please login first!");
//       return;
//     }

//     try {
//       const res = await addToWishlist({ userId, productId: id }).unwrap();
//       console.log("Added to wishlist:", res);
//       alert("Product added to wishlist");
//     } catch (err) {
//       console.error("Error adding to wishlist:", err);
//       if (err.data?.message === "Product already in wishlist") {
//         alert("Product already in wishlist");
//       }
//     }
//   };

//   return (
//     <div className="w-full h-screen  p-10 flex justify-center items-start px-4 md:px-8">
//       <div className="max-w-7xl w-full flex flex-col md:flex-row bg-white rounded  p-8 space-y-8 md:space-y-0 md:space-x-12">
//         <div className="flex flex-col space-y-4">
//           <img
//             src={data?.data.images[0]}
//             alt={data?.data.title}
//             className="w-full md:w-[500px] h-[500px] object-contain border rounded border-gray-400"
//           />

//           <div className="flex space-x-4 overflow-x-auto">
//             {data?.data.images.map((img, index) => (
//               <img
//                 key={index}
//                 src={img}
//                 alt={`Thumbnail ${index}`}
//                 className="w-24 h-24 object-contain border rounded cursor-pointer border-gray-400"
//               />
//             ))}
//           </div>
//         </div>

//         <div className="flex flex-col space-y-6 flex-1">
//           <h1 className="text-4xl font-bold text-[#003F62]">
//             {data?.data.title}
//           </h1>

//           <p className="text-3xl font-semibold">
//             Price: ${data?.data.variants[0].price}
//           </p>

//           <p className="text-green-600 font-medium">
//             <span className="text-black">Availability:</span> ✓ In Stock
//           </p>
//           <p className="font-light">Hurry up! Only 34 left in stock.</p>

//           <hr className="text-gray-400" />

//           <div className="flex flex-row space-x-4 items-center">
//             <h2 className="font-semibold text-xl">RAM:</h2>
//             <div className="flex space-x-4">
//               {data?.data.variants.map((variant, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setSelectedRam(variant.ram)}
//                   className={`px-4 py-2 border rounded cursor-pointer ${
//                     selectedRam === variant.ram
//                       ? "bg-gray-200 border"
//                       : "bg-gray-200 border-none"
//                   }`}
//                 >
//                   {variant.ram}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="flex items-center space-x-4 mt-4">
//             <span className="font-semibold text-lg">Quantity:</span>
//             <button className="px-3 py-1 bg-gray-300 rounded">-</button>
//             <span className="text-lg">1</span>
//             <button className="px-3 py-1 bg-gray-300 rounded">+</button>
//           </div>

//           <div className="flex space-x-4 mt-6">
//             <button className="bg-[#EDA415] text-white px-10 py-3 rounded-3xl text-lg cursor-pointer">
//               Edit Product
//             </button>
//             <button
//               onClick={() => handlCart(data?.data._id)}
//               className="bg-[#EDA415] text-white px-10 py-3 rounded-3xl text-lg cursor-pointer"
//             >
//               add to cart
//             </button>
//             <button
//               className="rounded-full p-3 text-lg bg-gray-200 cursor-pointer"
//               onClick={() => handleWishlist(data?.data._id)}
//             >
//               <Heart />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetails;



import { useParams } from "react-router-dom";
import { useProductByIdQuery } from "../redux/service/productApi";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useAddToCartMutation } from "../redux/service/cartApi";
import { useAddToWishlistMutation } from "../redux/service/wishlistApi";

function ProductDetails() {
  const userId = localStorage.getItem("seclob-userId");
  const [addToWishlist] = useAddToWishlistMutation();
  const { id } = useParams();
  const { data, isLoading, isError } = useProductByIdQuery(id);
  const [addToCart] = useAddToCartMutation();
  const [selectedRam, setSelectedRam] = useState("");

  useEffect(() => {
    if (data?.data?.variants.length > 0) {
      setSelectedRam(data.data.variants[0].ram);
    }
  }, [data]);

  if (isLoading) return <p>Loading product...</p>;
  if (isError) return <p>Error fetching product!</p>;

  const handlCart = async (id) => {
    if (!userId) {
      alert("Please login first!");
      return;
    }

    try {
      const res = await addToCart({ productId: id, userId, qty: 1 }).unwrap();
      console.log("Added to cart successfully", res);
    } catch (err) {
      console.log("Error adding to cart:", err);
    }
  };

  const handleWishlist = async (id) => {
    if (!userId) {
      alert("Please login first!");
      return;
    }

    try {
      const res = await addToWishlist({ userId, productId: id }).unwrap();
      console.log("Added to wishlist:", res);
      alert("Product added to wishlist");
    } catch (err) {
      console.error("Error adding to wishlist:", err);
      if (err.data?.message === "Product already in wishlist") {
        alert("Product already in wishlist");
      }
    }
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-10 flex justify-center items-start">
      <div className="max-w-7xl w-full flex flex-col md:flex-row bg-white rounded p-6 space-y-8 md:space-y-0 md:space-x-12">

        {/* Product Images */}
        <div className="flex flex-col space-y-4 items-center">
          <img
            src={data?.data.images[0]}
            alt={data?.data.title}
            className="w-full md:w-[500px] h-[300px] md:h-[500px] object-contain border rounded border-gray-400"
          />

          <div className="flex space-x-4 overflow-x-auto">
            {data?.data.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index}`}
                className="w-24 h-24 object-contain border rounded cursor-pointer border-gray-400"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col space-y-6 flex-1">
          <h1 className="text-2xl md:text-4xl font-bold text-[#003F62]">
            {data?.data.title}
          </h1>

          <p className="text-xl md:text-3xl font-semibold">
            Price: ${data?.data.variants[0].price}
          </p>

          <p className="text-green-600 font-medium">
            <span className="text-black">Availability:</span> ✓ In Stock
          </p>
          <p className="font-light">Hurry up! Only 34 left in stock.</p>

          <hr className="text-gray-400" />

          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 items-start md:items-center">
            <h2 className="font-semibold text-lg md:text-xl">RAM:</h2>
            <div className="flex space-x-4 flex-wrap">
              {data?.data.variants.map((variant, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedRam(variant.ram)}
                  className={`px-4 py-2 border rounded cursor-pointer ${
                    selectedRam === variant.ram
                      ? "bg-gray-200 border"
                      : "bg-gray-200 border-none"
                  }`}
                >
                  {variant.ram}
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-4 items-center mt-4">
            <span className="font-semibold text-lg">Quantity:</span>
            <button className="px-3 py-1 bg-gray-300 rounded">-</button>
            <span className="text-lg">1</span>
            <button className="px-3 py-1 bg-gray-300 rounded">+</button>
          </div>

          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mt-6">
            <button className="bg-[#EDA415] text-white px-6 py-2 rounded-3xl text-lg cursor-pointer">
              Edit Product
            </button>
            <button
              onClick={() => handlCart(data?.data._id)}
              className="bg-[#EDA415] text-white px-6 py-2 rounded-3xl text-lg cursor-pointer"
            >
              Add to Cart
            </button>
            <button
              className="rounded-full p-3 text-lg bg-gray-200 cursor-pointer"
              onClick={() => handleWishlist(data?.data._id)}
            >
              <Heart />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
