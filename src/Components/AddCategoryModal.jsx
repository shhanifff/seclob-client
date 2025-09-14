import React, { useState } from "react";
import { useAddCategoryMutation } from "../redux/service/categoryApi";

function AddCategoryModal({ isOpen, onClose }) {
  const [categoryName, setCategoryName] = useState("");
  const [addCategory] = useAddCategoryMutation();

  const handleAddCategory = async () => {
    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }

    try {
      const res = await addCategory({ categoryName }).unwrap();
      console.log(res);
      alert("New Category Created");
      setCategoryName("");
      onClose();
    } catch (error) {
      alert(error.data?.message || "Failed to add category");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Add New Category</h2>
        <input
          type="text"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Category Name"
          className="w-full border border-gray-400 px-3 py-2 rounded mb-4"
        />
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded w-full sm:w-1/2"
          >
            Cancel
          </button>
          <button
            onClick={handleAddCategory}
            className="px-4 py-2 bg-[#EDA415] text-white rounded w-full sm:w-1/2"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCategoryModal;
