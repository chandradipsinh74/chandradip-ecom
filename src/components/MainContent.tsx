import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
import { ChevronDown } from "lucide-react";
import axios from "axios";
import BookCard from "./BookCard";

export default function MainContent() {
  const { searchQuery, selectedCategories, minPrice, maxPrice, keyword } =
    useFilter();

  const [products, setProducts] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const itemsPerPage = 8;

  // Fetch products
  useEffect(() => {
    let url = "https://dummyjson.com/products?limit=100";

    if (keyword) {
      url = `https://dummyjson.com/products/search?q=${keyword}`;
    }

    axios
      .get(url)
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.error("Error fetching products: ", error);
      });
  }, [keyword]);

  // Reset to page 1 on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategories, minPrice, maxPrice, keyword, filter]);

  // Apply filters and clean products
  const getFilteredProducts = () => {
    let filtered = products;

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    if (minPrice !== undefined) {
      filtered = filtered.filter((product) => product.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter((product) => product.price <= maxPrice);
    }

    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (filter) {
      case "cheap":
        filtered = filtered.sort((a, b) => a.price - b.price);
        break;
      case "expensive":
        filtered = filtered.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        filtered = filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        filtered = filtered.sort((a, b) => a.id - b.id);
    }

    return filtered.filter(
      (product) =>
        product.thumbnail && product.title && product.price !== undefined
    );
  };

  const filteredProducts = getFilteredProducts();
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getPaginationButtons = () => {
    const buttons: number[] = [];
    const maxVisibleButtons = 5;

    if (totalPages <= maxVisibleButtons) {
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(i);
      }
    } else {
      const half = Math.floor(maxVisibleButtons / 2);
      let start = currentPage - half;
      let end = currentPage + half;

      if (start < 1) {
        start = 1;
        end = maxVisibleButtons;
      } else if (end > totalPages) {
        end = totalPages;
        start = totalPages - maxVisibleButtons + 1;
      }

      for (let i = start; i <= end; i++) {
        buttons.push(i);
      }
    }

    return buttons;
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col gap-6">
        {/* Header and filter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">
            {keyword
              ? `Results for "${keyword}"`
              : selectedCategories.length > 0
              ? selectedCategories[0].charAt(0).toUpperCase() +
                selectedCategories[0].slice(1)
              : "All Products"}
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({filteredProducts.length} products)
            </span>
          </h1>

          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm">
                {filter === "all"
                  ? "Sort by"
                  : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => {
                    setFilter("all");
                    setDropdownOpen(false);
                  }}
                  className={`block px-4 py-2 w-full text-left text-sm ${
                    filter === "all" ? "bg-gray-100" : "hover:bg-gray-50"
                  }`}
                >
                  Default
                </button>
                <button
                  onClick={() => {
                    setFilter("cheap");
                    setDropdownOpen(false);
                  }}
                  className={`block px-4 py-2 w-full text-left text-sm ${
                    filter === "cheap" ? "bg-gray-100" : "hover:bg-gray-50"
                  }`}
                >
                  Price: Low to High
                </button>
                <button
                  onClick={() => {
                    setFilter("expensive");
                    setDropdownOpen(false);
                  }}
                  className={`block px-4 py-2 w-full text-left text-sm ${
                    filter === "expensive" ? "bg-gray-100" : "hover:bg-gray-50"
                  }`}
                >
                  Price: High to Low
                </button>
                <button
                  onClick={() => {
                    setFilter("popular");
                    setDropdownOpen(false);
                  }}
                  className={`block px-4 py-2 w-full text-left text-sm ${
                    filter === "popular" ? "bg-gray-100" : "hover:bg-gray-50"
                  }`}
                >
                  Top Rated
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {paginatedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <BookCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  image={product.thumbnail}
                  price={product.price}
                  rating={product.rating}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col items-center mt-8">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>

                  {getPaginationButtons().map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-1 border rounded-lg text-sm ${
                        page === currentPage
                          ? "bg-black text-white border-black"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="text-gray-400 text-5xl mb-4">😕</div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 text-sm">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </section>
  );
}