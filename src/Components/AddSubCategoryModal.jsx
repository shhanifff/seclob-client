


import React, { useState } from "react";
import { useGetCategoryQuery, useAddSubCategoryMutation } from "../redux/service/categoryApi";

function AddSubCategoryModal({ isOpen, onClose }) {
  const [mainCategory, setMainCategory] = useState("");
  const [subCategoryName, setSubCategoryName] = useState("");

  const { data } = useGetCategoryQuery();
  const [addSubCategory] = useAddSubCategoryMutation();

  const handleAddSubCategory = async () => {
    if (!mainCategory || !subCategoryName) {
      alert("Please select main category and enter subcategory name");
      return;
    }

    try {
      const res = await addSubCategory({
        categoryName: mainCategory,
        subCateName: subCategoryName,
      }).unwrap();

      alert(res.message || "Subcategory added successfully");
      setMainCategory("");
      setSubCategoryName("");
      onClose();
    } catch (error) {
      alert(error.data?.message || "Failed to add subcategory");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Add New Subcategory</h2>

        {/* Dropdown for Main Category */}
        <select
          value={mainCategory}
          onChange={(e) => setMainCategory(e.target.value)}
          className="w-full border border-gray-400 px-3 py-2 rounded mb-4"
        >
          <option value="">Select Main Category</option>
          {data?.data?.map((cat) => (
            <option key={cat._id} value={cat.mainCategory}>
              {cat.mainCategory}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={subCategoryName}
          onChange={(e) => setSubCategoryName(e.target.value)}
          placeholder="Subcategory Name"
          className="w-full border border-gray-400 px-3 py-2 rounded mb-4"
        />

        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded w-1/2"
          >
            Cancel
          </button>
          <button
            onClick={handleAddSubCategory}
            className="px-4 py-2 bg-[#EDA415] text-white rounded w-1/2"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddSubCategoryModal;
