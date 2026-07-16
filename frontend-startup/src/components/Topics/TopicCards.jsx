import { Link } from "react-router-dom";
import {
  FaBookOpen,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";

const TopicCard = ({ topic }) => {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image */}

      <div className="relative overflow-hidden">

        <img
          src={topic.image}
          alt={topic.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Category */}

        <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white">

          {topic.category}

        </span>

      </div>

      {/* Content */}

      <div className="p-6">

        {/* Difficulty & Articles */}

        <div className="flex items-center justify-between">

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

            {topic.level}

          </span>

          <div className="flex items-center gap-2 text-sm text-slate-500">

            <FaBookOpen />

            {topic.articles} {topic.articles === 1 ? "Article" : "Articles"}

          </div>

        </div>

        {/* Title */}

        <h3 className="mt-5 text-2xl font-bold text-slate-800 transition group-hover:text-blue-600">

          {topic.title}

        </h3>

        {/* Description */}

        <p className="mt-4 leading-7 text-slate-600">

          {topic.description}

        </p>

        {/* Rating */}

        <div className="mt-6 flex items-center gap-1">

          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />

          <span className="ml-2 text-sm text-slate-500">

            ({topic.rating})

          </span>

        </div>

        {/* Button */}

        <Link
          to={`/topics/${topic.id}`}
          className="mt-8 inline-flex items-center gap-3 font-semibold text-blue-600 transition hover:gap-4"
        >
          Read More

          <FaArrowRight />

        </Link>

      </div>

    </div>
  );
};

export default TopicCard;
