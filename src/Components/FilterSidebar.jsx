import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useGetCategoryQuery } from "../redux/service/categoryApi";

function FilterSidebar({ selectedSubcategories, setSelectedSubcategories }) {
  const [openCategories, setOpenCategories] = useState({});
  const { data } = useGetCategoryQuery();

  const handleSubcategoryToggle = (sub) => {
    // Only one subcategory allowed at a time
    const updatedSubcategories = selectedSubcategories.includes(sub)
      ? []
      : [sub];
    setSelectedSubcategories(updatedSubcategories);
    console.log("Subcategory selected:", updatedSubcategories);
  };

  const handleCategoryToggle = (categoryId) => {
    setOpenCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  useEffect(() => {
    console.log("Fetched filter data:", data);
  }, [data]);

  return (
    <div className="w-64 h-screen bg-white p-4 fixed">
      <h2 className="text-lg mb-4 text-[#003F62]">Categories</h2>

      <div className="space-y-4">
        {data?.data.map((categoryItem) => (
          <div key={categoryItem._id}>
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => handleCategoryToggle(categoryItem._id)}
            >
              <span>{categoryItem.mainCategory}</span>
              {openCategories[categoryItem._id] ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}
            </div>

            {openCategories[categoryItem._id] && (
              <div className="pl-4 mt-2 space-y-2">
                {categoryItem.subCategory.map((sub) => (
                  <label key={sub} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedSubcategories.includes(sub)}
                      onChange={() => handleSubcategoryToggle(sub)}
                    />

                    <span>{sub}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">Selected:</h3>
        <div>{selectedSubcategories.join(", ") || "None"}</div>
      </div>
    </div>
  );
}

export default FilterSidebar;
