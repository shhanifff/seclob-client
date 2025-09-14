// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// import FilterSidebar from "../Components/FilterSidebar";
// import AddProductModal from "../Components/AddProductModal";
// import AddCategoryModal from "../Components/AddCategoryModal";

// import { useAllProductQuery } from "../redux/service/productApi";
// import AddSubCategoryModal from "../Components/AddSubCategoryModal";

// function Home({ searchTerm }) {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("seclob-token");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
//   const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);

//   const [page, setPage] = useState(1);
//   const limit = 6;

//   const [selectedSubcategories, setSelectedSubcategories] = useState([]);

//   const { data, refetch } = useAllProductQuery({
//     page,
//     limit,
//     search: searchTerm,
//     subcategories: selectedSubcategories,
//   });

//   useEffect(() => {
//     console.log("Search Term:", searchTerm);
//   }, [searchTerm]);

//   useEffect(() => {
//     console.log("All product data:", data);
//   }, [data]);

//   useEffect(() => {
//     setPage(1);
//     refetch();
//     console.log("Search or Subcategory changed, refetching data");
//   }, [searchTerm, selectedSubcategories]);

//   const handleNextPage = () => setPage((prev) => prev + 1);
//   const handlePrevPage = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

//   return (
//     <div className="flex min-h-screen px-4 md:px-8">
//       <div className="w-64">
//         <FilterSidebar
//           selectedSubcategories={selectedSubcategories}
//           setSelectedSubcategories={setSelectedSubcategories}
//         />
//       </div>

//       <div className="flex-1 p-6">
//         <div className="flex justify-end mb-6 space-x-4">
//           <button
//             onClick={() => setIsCategoryModalOpen(true)}
//             className="bg-[#EDA415] text-white px-5 py-4 rounded-2xl cursor-pointer"
//           >
//             Add Category
//           </button>
//           <button
//             onClick={() => {
//               if (!token) {
//                 alert("Please login first!");
//                 return;
//               }
//               setIsSubCategoryModalOpen(true);
//             }}
//             className="bg-[#EDA415] text-white px-5 py-3 rounded-2xl cursor-pointer"
//           >
//             Add Subcategory
//           </button>

//           <button
//             onClick={() => {
//               if (!token) {
//                 alert("Please login first!");
//                 return;
//               }
//               setIsModalOpen(true);
//             }}
//             className="bg-[#EDA415] text-white px-5 py-3 rounded-2xl cursor-pointer"
//           >
//             Add Product
//           </button>
//         </div>

//         {/* Products */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {data?.data.map((item) => (
//             <div
//               onClick={() => navigate(`/product/${item._id}`)}
//               key={item._id}
//               className="bg-white p-6 flex flex-col space-y-2 rounded-md border border-gray-300 hover:shadow-md cursor-pointer"
//             >
//               <img
//                 src={item.images[0]}
//                 alt={item.title}
//                 className="h-44 w-full object-contain"
//               />
//               <h1 className="uppercase font-bold text-[#003F62]">
//                 {item.title}
//               </h1>
//               <h1 className="font-medium">${item.variants[0].price}</h1>
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-center items-center space-x-4 mt-6">
//           <button
//             onClick={handlePrevPage}
//             disabled={page === 1}
//             className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 disabled:opacity-50"
//           >
//             Prev
//           </button>

//           <span>Page {page}</span>

//           <button
//             onClick={handleNextPage}
//             disabled={data?.data.length < limit}
//             className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       <AddProductModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         refetch={refetch}
//       />

//       <AddCategoryModal
//         isOpen={isCategoryModalOpen}
//         onClose={() => setIsCategoryModalOpen(false)}
//       />

//       <AddSubCategoryModal
//         isOpen={isSubCategoryModalOpen}
//         onClose={() => setIsSubCategoryModalOpen(false)}
//       />
//     </div>
//   );
// }

// export default Home;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

import FilterSidebar from "../Components/FilterSidebar";
import AddProductModal from "../Components/AddProductModal";
import AddCategoryModal from "../Components/AddCategoryModal";
import AddSubCategoryModal from "../Components/AddSubCategoryModal";

import { useAllProductQuery } from "../redux/service/productApi";

function Home({ searchTerm }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("seclob-token");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 6;

  const [selectedSubcategories, setSelectedSubcategories] = useState([]);

  const { data, refetch } = useAllProductQuery({
    page,
    limit,
    search: searchTerm,
    subcategories: selectedSubcategories,
  });

  useEffect(() => {
    setPage(1);
    refetch();
    console.log("Search or Subcategory changed, refetching data");
  }, [searchTerm, selectedSubcategories]);

  const handleNextPage = () => setPage((prev) => prev + 1);
  const handlePrevPage = () => setPage((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="flex min-h-screen px-4 md:px-8">
      
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="bg-[#003F62] text-white p-3 rounded-full shadow-lg"
        >
          <Menu size={24} />
        </button>
      </div>

      <div
        className={`
          fixed top-0 left-0 w-64 h-full bg-white shadow-md  transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:block
        `}
      >
        <div className="flex justify-between items-center p-4 border-b md:hidden">
          <h2 className="text-lg font-bold text-[#003F62]">Filters</h2>
          <button onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <FilterSidebar
          selectedSubcategories={selectedSubcategories}
          setSelectedSubcategories={setSelectedSubcategories}
        />
      </div>

      {/* Overlay behind Sidebar when open on small screens */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="flex justify-end mb-6 space-x-4">
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="bg-[#EDA415] text-white px-5 py-4 rounded-2xl cursor-pointer"
          >
            Add Category
          </button>

          <button
            onClick={() => {
              if (!token) {
                alert("Please login first!");
                return;
              }
              setIsSubCategoryModalOpen(true);
            }}
            className="bg-[#EDA415] text-white px-5 py-3 rounded-2xl cursor-pointer"
          >
            Add Subcategory
          </button>

          <button
            onClick={() => {
              if (!token) {
                alert("Please login first!");
                return;
              }
              setIsModalOpen(true);
            }}
            className="bg-[#EDA415] text-white px-5 py-3 rounded-2xl cursor-pointer"
          >
            Add Product
          </button>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.data.map((item) => (
            <div
              key={item._id}
              onClick={() => navigate(`/product/${item._id}`)}
              className="bg-white p-6 flex flex-col space-y-2 rounded-md border border-gray-300 hover:shadow-md cursor-pointer"
            >
              <img
                src={item.images[0]}
                alt={item.title}
                className="h-44 w-full object-contain"
              />
              <h1 className="uppercase font-bold text-[#003F62]">
                {item.title}
              </h1>
              <h1 className="font-medium">${item.variants[0].price}</h1>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-4 mt-6">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 disabled:opacity-50"
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button
            onClick={handleNextPage}
            disabled={data?.data.length < limit}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modals */}
      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        refetch={refetch}
      />

      <AddCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
      />

      <AddSubCategoryModal
        isOpen={isSubCategoryModalOpen}
        onClose={() => setIsSubCategoryModalOpen(false)}
      />
    </div>
  );
}

export default Home;
