import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface BookCardProps {
  id: number;
  title: string;
  image: string;
  price: number;
  rating?: number;
}

const BookCard = ({ id, title, image, price, rating = 0 }: BookCardProps) => {
  return (
    <Link
      to={`/product/${id}`}
      className="group flex flex-col border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-medium text-gray-800 line-clamp-1">{title}</h3>
        
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.round(rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-300 text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">{rating.toFixed(1)}</span>
        </div>
        
        <p className="font-bold text-gray-900 mt-1">${price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default BookCard;