import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaClock,
  FaArrowRight,
  FaRocket,
} from "react-icons/fa";

const articles = [
  {
    id: 1,
    title: "How to Register Your Startup in India",
    category: "Registration",
    readTime: "6 min read",
    author: "Startup Navigator",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600",
    description:
      "A complete step-by-step guide to registering your startup legally and choosing the right business structure.",
  },
  {
    id: 2,
    title: "Startup Funding: From Seed to Series A",
    category: "Funding",
    readTime: "8 min read",
    author: "Finance Expert",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600",
    description:
      "Understand different funding stages, investor expectations, and how to prepare your startup for investment.",
  },
  {
    id: 3,
    title: "Build a Strong Startup Team",
    category: "Hiring",
    readTime: "5 min read",
    author: "HR Advisor",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600",
    description:
      "Learn recruitment strategies, culture building, onboarding, and retaining top talent.",
  },
  {
    id: 4,
    title: "AI Tools Every Founder Should Use",
    category: "AI Tools",
    readTime: "7 min read",
    author: "AI Specialist",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600",
    description:
      "Boost productivity using AI for content creation, coding, customer support, marketing, and automation.",
  },
  {
    id: 5,
    title: "Branding That Customers Remember",
    category: "Marketing",
    readTime: "5 min read",
    author: "Marketing Mentor",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    description:
      "Create a memorable brand identity with positioning, messaging, and visual consistency.",
  },
  {
    id: 6,
    title: "GST & Taxation for Startups",
    category: "Taxation",
    readTime: "9 min read",
    author: "Tax Consultant",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600",
    description:
      "Everything startup founders should know about GST registration, taxation, compliance, and financial planning.",
  },
];

const PopularArticles = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}

        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            <FaRocket />
            Popular Articles
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Learn From Our Most Popular Startup Guides
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Explore expert-written articles covering startup registration,
            funding, hiring, branding, taxation, AI tools, marketing, and
            business growth.
          </p>
        </div>

        {/* Articles */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}

              <div className="overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-6">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                  {article.category}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-slate-800 transition group-hover:text-blue-600">
                  {article.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {article.description}
                </p>

                {/* Meta */}

                <div className="mt-auto flex items-end justify-between gap-4 border-t pt-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <FaUserCircle />
                      {article.author}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <FaClock />
                      {article.readTime}
                    </div>
                  </div>

                  <Link
                    to={`/topics/${article.id}`}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-2 py-2 font-semibold text-blue-600 transition hover:bg-blue-50 hover:gap-3"
                  >
                    Read More
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}

        <div className="mt-16 text-center">
          <Link
            to="/topics"
            className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-white font-semibold shadow-lg transition duration-300 hover:bg-blue-700 hover:scale-105"
          >
            View All Articles
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularArticles;
