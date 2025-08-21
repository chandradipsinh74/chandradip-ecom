import { useEffect, useState } from "react";
import { UserRound, UserRoundCheck } from "lucide-react";

interface Author {
  name: string;
  isFollowing: boolean;
  image: string;
}

const TopSeller = () => {
  const [authors, setAuthors] = useState<Author[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/?results=5");
        const data = await response.json();
        const authorsData: Author[] = data.results.map((user: any) => ({
          name: `${user.name.first} ${user.name.last}`,
          isFollowing: false,
          image: user.picture.medium,
        }));
        setAuthors(authorsData);
      } catch (error) {
        console.error("Error fetching authors:", error);
      }
    };
    fetchData();
  }, []);

  const handleFollowClick = (index: number) => {
    setAuthors((prevAuthor) =>
      prevAuthor.map((author, i) =>
        i === index ? { ...author, isFollowing: !author.isFollowing } : author
      )
    );
  };

  return (
    <div className="bg-white p-5 border rounded-lg shadow-sm sticky top-20">
      <h2 className="text-xl font-bold mb-5 text-gray-800">Top Sellers</h2>

      <ul className="space-y-4">
        {authors.map((author, index) => (
          <li key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={author.image}
                alt={author.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {author.name}
                </p>
                <p className="text-xs text-gray-500">
                  {author.isFollowing ? "Following" : "New seller"}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleFollowClick(index)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs ${
                author.isFollowing
                  ? "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  : "bg-black text-white hover:bg-gray-800"
              } transition-colors`}
            >
              {author.isFollowing ? (
                <>
                  <UserRoundCheck className="w-3 h-3" />
                  <span>Following</span>
                </>
              ) : (
                <>
                  <UserRound className="w-3 h-3" />
                  <span>Follow</span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopSeller;