import React, { useState } from "react";
import { useAddProductMutation } from "../redux/service/productApi";
import { useGetCategoryQuery } from "../redux/service/categoryApi";

function AddProductModal({ isOpen, onClose, refetch }) {
  const [title, setTitle] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [description, setDescription] = useState("");
  const [variants, setVariants] = useState([{ ram: "GB", price: "", qty: "" }]);
  const [images, setImages] = useState([]);

  const [addProduct, { isLoading }] = useAddProductMutation();
  const { data } = useGetCategoryQuery();

  const handleVariantChange = (index, field, value) => {
    const newVariants = [...variants];
    newVariants[index][field] =
      field === "price" || field === "qty" ? Number(value) : value;
    setVariants(newVariants);
  };

  const addVariant = () => {
    setVariants([...variants, { ram: "GB", price: "", qty: "" }]);
  };
  const [selectedMainCategory, setSelectedMainCategory] = useState("");

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (images.length + files.length > 5) {
      alert("You can only select up to 5 images.");
      return;
    }

    setImages((prev) => [...prev, ...files]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAdd = async () => {
    if (
      !title.trim() ||
      !subCategory.trim() ||
      !description.trim() ||
      variants.some((v) => !v.ram.trim() || v.price <= 0 || v.qty <= 0) ||
      images.length === 0
    ) {
      alert("Fill blank fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subCategory", subCategory);
    formData.append("category", selectedMainCategory);

    formData.append("description", description);
    formData.append("variants", JSON.stringify(variants));
    images.forEach((img) => formData.append("images", img));

    try {
      const res = await addProduct(formData).unwrap();
      console.log("Success:", res);
      alert("Product added");
      refetch();
      onClose();
    } catch (error) {
      const msg = error?.data?.message || error.message;
      console.error("Error uploading:", msg);

      if (msg === "Product already exist") {
        alert("Product already exists!");
      } else {
        alert("Something went wrong. Try again!");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-auto">
      <div className="bg-white rounded-xl p-6 w-[60%]">
        <div className="flex flex-col space-y-4">
          {/* Title */}
          <div className="flex justify-between items-center">
            <label className="text-lg text-gray-400">Title :</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-400 rounded-lg w-[70%] p-2"
            />
          </div>

          {/* Variants */}
          <div className="flex items-center">
            <label className="text-lg text-gray-400">Variants :</label>
            <div className="flex flex-col space-y-2 ml-[6.5%]">
              {variants.map((variant, idx) => (
                <div
                  key={idx}
                  className="w-[60%] flex flex-row ml-[21.5%] gap-6"
                >
                  <div className="flex flex-row items-center space-x-2">
                    <label className="text-gray-400">RAM</label>
                    <input
                      type="text"
                      value={variant.ram}
                      onChange={(e) =>
                        handleVariantChange(idx, "ram", e.target.value)
                      }
                      className="p-2 border border-gray-400 rounded-md w-32"
                    />
                  </div>
                  <div className="flex flex-row items-center space-x-2">
                    <label className="text-gray-400">PRICE</label>
                    <input
                      type="number"
                      value={variant.price}
                      onChange={(e) =>
                        handleVariantChange(idx, "price", e.target.value)
                      }
                      className="p-2 border border-gray-400 rounded-md w-32"
                    />
                  </div>
                  <div className="flex flex-row items-center space-x-2">
                    <label className="text-gray-400">QUANTITY</label>
                    <input
                      type="number"
                      value={variant.qty}
                      onChange={(e) =>
                        handleVariantChange(idx, "qty", e.target.value)
                      }
                      className="p-2 border border-gray-400 rounded-md w-32"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              className="bg-[#3C3C3C] text-white p-3 rounded-md cursor-pointer"
              onClick={addVariant}
            >
              Add Variants
            </button>
          </div>

          <div className="flex justify-between items-center">
            <label className="text-lg text-gray-400">Sub Category :</label>
            <select
              value={subCategory}
              onChange={(e) => {
                const sub = e.target.value;
                setSubCategory(sub);

                const mainCat = data?.data?.find((cat) =>
                  cat.subCategory.includes(sub)
                )?.mainCategory;
                setSelectedMainCategory(mainCat || "");
              }}
              className="border border-gray-400 rounded-lg w-[70%] p-2"
            >
              <option value="">Select Subcategory</option>
              {data?.data?.map((cat) =>
                cat.subCategory.map((sub, idx) => (
                  <option key={`${cat._id}-${idx}`} value={sub}>
                    {sub} ({cat.mainCategory})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="flex justify-between items-center">
            <label className="text-lg text-gray-400">Description :</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border border-gray-400 rounded-lg w-[70%] p-2"
            />
          </div>

          <div className="flex items-center space-x-4">
            <label className="text-lg text-gray-400">Images :</label>

            <div className="flex gap-4 overflow-x-auto ml-[20.5%]">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-24 h-24 border rounded-md border-gray-400 overflow-hidden"
                >
                  <button
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs z-10"
                  >
                    ×
                  </button>
                  <img
                    src={URL.createObjectURL(img)}
                    alt={`preview-${idx}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              <label className="flex items-center justify-center w-24 h-24 border-2 border-gray-400 border-dotted rounded-lg cursor-pointer">
                <span className="text-3xl text-gray-400">+</span>
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={onClose}
            className="bg-gray-300 px-5 py-3 rounded hover:bg-gray-400"
          >
            DISCARD
          </button>
          <button
            className="bg-yellow-500 text-white px-5 py-3 rounded hover:bg-yellow-600"
            onClick={handleAdd}
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "ADD"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddProductModal;
