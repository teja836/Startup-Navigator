import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import SearchBar from "../components/Topics/SearchBar";
import CategoryFilter from "../components/Topics/CategoryFilter";
import TopicCard from "../components/Topics/TopicCards";
import Pagination from "../components/Topics/Pagination";

import topicsData from "../data/topicsData";
import articlesData from "../data/articlesData";

const Topics = () => {

  const [search, setSearch] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState(requestedCategory || "All");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const resetToFirstPage = (update) => (value) => {
    update(value);
    setCurrentPage(1);
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setSearchParams(category === "All" ? {} : { category });
  };

  // Filter Topics

  const filteredTopics = useMemo(() => {

    return topicsData.map((topic) => ({
      ...topic,
      articles: articlesData.filter((article) => article.category === topic.category && article.status === "Published").length,
    })).filter((topic) => {

      const matchesCategory =
        selectedCategory === "All" ||
        topic.category === selectedCategory;

      const matchesSearch =
        topic.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        topic.description
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;

    });

  }, [search, selectedCategory]);

  // Pagination

  const totalPages = Math.ceil(
    filteredTopics.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentTopics = filteredTopics.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (

    <div className="min-h-screen bg-slate-50">

      {/* Search */}

      <SearchBar search={search} setSearch={resetToFirstPage(setSearch)} />

      {/* Categories */}

      <CategoryFilter

        selectedCategory={selectedCategory}

        setSelectedCategory={selectCategory}

      />

      {/* Topic Cards */}

      <section className="py-14">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="mb-8 flex items-center justify-between">

            <h2 className="text-3xl font-bold text-slate-800">

              Startup Topics

            </h2>

            <p className="text-slate-500">

              {filteredTopics.length} Topics Found

            </p>

          </div>

          {/* Grid */}

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {currentTopics.length > 0 ? (

              currentTopics.map((topic) => (

                <TopicCard

                  key={topic.id}

                  topic={topic}

                />

              ))

            ) : (

              <div className="col-span-full rounded-2xl bg-white p-16 text-center shadow-sm">

                <h3 className="text-2xl font-bold text-slate-700">

                  No Topics Found

                </h3>

                <p className="mt-3 text-slate-500">

                  Try another search keyword or category.

                </p>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* Pagination */}

      {totalPages > 1 && (

        <Pagination

          currentPage={currentPage}

          totalPages={totalPages}

          onPageChange={setCurrentPage}

        />

      )}

    </div>

  );

};

export default Topics;
