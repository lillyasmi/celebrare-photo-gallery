import useFetchPhotos from "../hooks/useFetchPhotos";
import { useState, useCallback, useMemo } from "react";
import { useReducer } from "react";
import { favouritesReducer, initialState } from "../reducers/favouritesReducer";
function Gallery() {
  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");

  const handleSearch = useCallback((e) => {
  setSearch(e.target.value);
}, []);

const filteredPhotos = useMemo(() => {
  return photos.filter((photo) =>
    photo.author.toLowerCase().includes(search.toLowerCase())
  );
}, [photos, search]);

const [state, dispatch] = useReducer(favouritesReducer, initialState);
const toggleFavourite = (photo) => {
  dispatch({ type: "TOGGLE_FAV", payload: photo });
};
  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
    <div className="bg-white p-6 rounded-2xl shadow mb-6">
    <h1 className="text-2xl font-bold mb-2">Photo Gallery</h1>
    <p className="text-gray-500 text-sm">
        Browse photos, search by author, and mark favourites.
    </p>
    </div>
    <div className="bg-white p-4 rounded-2xl shadow mb-6">
    <p className="text-sm text-gray-600 mb-2">Search by author</p>
    
    <input
        type="text"
        placeholder="Type an author name"
        value={search}
        onChange={handleSearch}
        className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
    />
    </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {filteredPhotos.map((photo) =>  (
          <div
            key={photo.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
            <img
            src={photo.download_url}
            alt={photo.author}
            className="w-full h-48 object-cover"
            />

            <div className="flex justify-between items-center p-3">
            <p className="text-sm font-medium">{photo.author}</p>

            <button
            onClick={() => toggleFavourite(photo)}
            className="flex items-center justify-center p-1"
            >
            {state.favourites.find((item) => item.id === photo.id) ? (
                // Filled heart (proper shape)
                <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-red-500"
                fill="currentColor"
                >
                <path d="M12 20.5c-.3 0-.6-.1-.8-.3C8.2 17.6 4 13.9 4 9.5 4 7 6 5 8.5 5c1.5 0 2.9.8 3.5 2 .6-1.2 2-2 3.5-2C18 5 20 7 20 9.5c0 4.4-4.2 8.1-7.2 10.7-.2.2-.5.3-.8.3z" />
                </svg>
            ) : (
                // Outline heart (proper shape)
                <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-gray-400 hover:text-red-400 transition"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                >
                <path d="M12 20.5c-.3 0-.6-.1-.8-.3C8.2 17.6 4 13.9 4 9.5 4 7 6 5 8.5 5c1.5 0 2.9.8 3.5 2 .6-1.2 2-2 3.5-2C18 5 20 7 20 9.5c0 4.4-4.2 8.1-7.2 10.7-.2.2-.5.3-.8.3z" />
                </svg>
            )}
            </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;