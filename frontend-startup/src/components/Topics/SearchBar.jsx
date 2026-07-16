import {
  FaSearch,
  FaTimes,
  FaRocket,
} from "react-icons/fa";

const SearchBar = ({ search, setSearch }) => {

  const popularTopics = [
    "Registration",
    "Funding",
    "Legal",
    "Marketing",
    "Hiring",
    "AI Tools",
  ];

  return (

    <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-20">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-600">

            <FaRocket />

            Explore Topics

          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900">

            Discover Startup Knowledge

          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Search startup guides, AI resources, funding articles,
            legal compliance, marketing strategies, hiring tips,
            taxation, and business growth.

          </p>

        </div>

        {/* Search */}

        <div className="mx-auto mt-12 max-w-4xl">

          <div className="flex flex-col md:flex-row gap-4">

            {/* Input */}

            <div className="relative flex-1">

              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

              <input
                type="text"
                placeholder="Search startup topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-gray-300 bg-white py-4 pl-14 pr-14 text-lg shadow-sm outline-none transition duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

              {search && (

                <button
                  onClick={() => setSearch("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-500"
                >

                  <FaTimes />

                </button>

              )}

            </div>

            {/* Search Button */}

            <button
              type="button"
              onClick={() => setSearch(search)}
              className="rounded-2xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:bg-blue-700 hover:scale-105"
            >

              Search

            </button>

          </div>

        </div>

        {/* Popular Tags */}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

          <span className="text-sm font-semibold text-slate-600">

            Popular Searches:

          </span>

          {popularTopics.map((topic) => (

            <button
              key={topic}
              type="button"
              onClick={() => setSearch(topic)}
              className="rounded-full border border-blue-200 bg-white px-5 py-2 text-sm font-medium text-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white"
            >

              {topic}

            </button>

          ))}

        </div>

      </div>

    </section>

  );
};

export default SearchBar;
