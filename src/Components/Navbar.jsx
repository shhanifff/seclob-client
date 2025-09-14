// import React, { useState } from "react";
// import { Search, ShoppingCart, Heart, User } from "lucide-react";
// import WishlistSidebar from "./WishlistSidebar";
// import CartSidebar from "./CartSidebar";
// import { useNavigate } from "react-router-dom";

// function Navbar({ setSearchTerm }) {
//   const cartCount = 3;
//   const wishlistCount = 5;

//   const navigate = useNavigate();

//   const [isWishlistOpen, setIsWishlistOpen] = useState(false);
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   const token = localStorage.getItem("seclob-token");

//   return (
//     <>
//       <nav className="bg-[#003F62] text-white p-4 px-4 md:px-8 lg:px-12 flex items-center justify-between flex-wrap sticky top-0 z-50">
//         <div className="flex items-center bg-white rounded-md flex-grow max-w-md mx-auto my-2 md:my-0">
//           <input
//             type="text"
//             placeholder="Search products..."
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="outline-none p-3 text-black w-full"
//           />
//           <button className="bg-[#EDA415] px-4 py-3 cursor-pointer rounded-md ">
//             Search
//           </button>
//         </div>

//         <div className="flex items-center space-x-6 mt-2 md:mt-0">
//           <div
//             className="relative cursor-pointer"
//             onClick={() => {
//               if (!token) {
//                 alert("Please login first!");
//                 return;
//               }
//               setIsCartOpen(true);
//             }}
//           >
//             <ShoppingCart size={24} />
//             <div className="absolute -bottom-2 -right-2 bg-[#EDA415] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
//               {cartCount}
//             </div>
//           </div>

//           {token ? (
//             <h1 className="cursor-pointer" onClick={() => localStorage.clear()}>
//               Log Out
//             </h1>
//           ) : (
//             <h1 className="cursor-pointer" onClick={() => navigate("/signIn")}>
//               Login
//             </h1>
//           )}

//           <div
//             className="relative cursor-pointer"
//             onClick={() => {
//               if (!token) {
//                 alert("Please login first!");
//                 return;
//               }
//               setIsWishlistOpen(true);
//             }}
//           >
//             <Heart size={24} />
//             <div className="absolute -bottom-2 -right-2 bg-[#EDA415] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
//               {wishlistCount}
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Sidebars */}
//       {isWishlistOpen && (
//         <WishlistSidebar onClose={() => setIsWishlistOpen(false)} />
//       )}
//       {isCartOpen && <CartSidebar onClose={() => setIsCartOpen(false)} />}
//     </>
//   );
// }

// export default Navbar;

import React, { useState } from "react";
import { Search, ShoppingCart, Heart } from "lucide-react";
import WishlistSidebar from "./WishlistSidebar";
import CartSidebar from "./CartSidebar";
import { useNavigate } from "react-router-dom";

function Navbar({ setSearchTerm }) {
  const cartCount = 3;
  const wishlistCount = 5;
  const navigate = useNavigate();
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const token = localStorage.getItem("seclob-token");

  return (
    <>
      <nav className="bg-[#003F62] text-white p-4 px-4 md:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between sticky top-0 z-50">
        <div className="flex items-center bg-white rounded-md w-full md:max-w-md mx-auto my-2 md:my-0">
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-none p-3 text-black w-full"
          />
          <button className="bg-[#EDA415] px-4 py-3 cursor-pointer rounded-md">
            Search
          </button>
        </div>

        <div className="flex items-center space-x-6 mt-2 md:mt-0">
          <div
            className="relative cursor-pointer"
            onClick={() => {
              if (!token) {
                alert("Please login first!");
                return;
              }
              setIsCartOpen(true);
            }}
          >
            <ShoppingCart size={24} />
            <div className="absolute -bottom-2 -right-2 bg-[#EDA415] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </div>
          </div>

          <div
            className="relative cursor-pointer"
            onClick={() => {
              if (!token) {
                alert("Please login first!");
                return;
              }
              setIsWishlistOpen(true);
            }}
          >
            <Heart size={24} />
            <div className="absolute -bottom-2 -right-2 bg-[#EDA415] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {wishlistCount}
            </div>
          </div>

          {token ? (
            <h1 className="cursor-pointer" onClick={() => localStorage.clear()}>
              Log Out
            </h1>
          ) : (
            <h1 className="cursor-pointer" onClick={() => navigate("/signIn")}>
              Login
            </h1>
          )}
        </div>
      </nav>

      {isWishlistOpen && (
        <WishlistSidebar onClose={() => setIsWishlistOpen(false)} />
      )}
      {isCartOpen && <CartSidebar onClose={() => setIsCartOpen(false)} />}
    </>
  );
}

export default Navbar;
