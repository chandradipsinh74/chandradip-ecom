import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
import { X } from "lucide-react";

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
    setKeyword,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "apple",
    "watch",
    "Fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Product categories fetch error: ", error);
      }
    };
    fetchCategories();
  }, []);

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const parsed = parseFloat(value);
    setMinPrice(!isNaN(parsed) ? parsed : undefined);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const parsed = parseFloat(value);
    setMaxPrice(!isNaN(parsed) ? parsed : undefined);
  };

  const handleRadioChangeCategories = (category: string) => {
    setSelectedCategories([category]);
  };

  const handleKeywordClick = (keyword: string) => {
    setKeyword(keyword);
    onClose(); // Close sidebar on mobile when keyword is selected
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setSelectedCategories([]);
    setKeyword("");
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      <div
        className={`fixed top-0 left-0 h-screen w-64 p-4 text-sm overflow-y-hidden bg-white z-50 transition-transform duration-300 ease-in-out shadow-lg ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className="md:hidden absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-5 h-5" />
        </button>

        <h1 className="text-xl font-bold mb-6 mt-2">My Store</h1>
        <section className="space-y-6">
          <div>
            <input
              type="text"
              className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div>
            <h2 className="font-semibold mb-2 text-gray-700">Price Range</h2>
            <div className="flex gap-3">
              <input
                type="number"
                className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-black text-sm"
                placeholder="Min price"
                value={minPrice !== undefined ? minPrice.toString() : ""}
                onChange={handleMinPriceChange}
                min="0"
              />
              <input
                type="number"
                className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-black text-sm"
                placeholder="Max price"
                value={maxPrice !== undefined ? maxPrice.toString() : ""}
                onChange={handleMaxPriceChange}
                min="0"
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h2 className="font-semibold mb-2 text-gray-700">Categories</h2>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {categories.map((category, index) => (
                <label
                  key={index}
                  className="flex items-center text-sm hover:bg-gray-50 px-2 py-1.5 rounded cursor-pointer"
                >
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    onChange={() => handleRadioChangeCategories(category)}
                    className="mr-3 h-4 w-4 accent-black"
                    checked={selectedCategories.includes(category)}
                  />
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </label>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div>
            <h2 className="font-semibold mb-2 text-gray-700">Popular Searches</h2>
            <div className="flex flex-wrap gap-2">
              {keywords.slice(0, 6).map((keyword, index) => (
                <button
                  key={index}
                  onClick={() => handleKeywordClick(keyword)}
                  className="px-3 py-1.5 text-xs border rounded-full hover:bg-black hover:text-white transition-colors"
                >
                  {keyword.charAt(0).toUpperCase() + keyword.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleResetFilters}
            className="w-full py-2.5 bg-black text-white rounded-lg text-sm font-medium mb-4 hover:bg-gray-800 transition-colors"
          >
            Reset All Filters
          </button>
        </section>
      </div>
    </>
  );
};

export default Sidebar;