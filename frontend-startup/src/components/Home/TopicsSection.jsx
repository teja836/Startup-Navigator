import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaMoneyBillWave,
  FaBalanceScale,
  FaUsers,
  FaBullhorn,
  FaRobot,
  FaChartLine,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

const topics = [
  {
    id: 1,
    title: "Company Registration",
    category: "Registration",
    description:
      "Learn how to register your startup, choose the right business structure, and complete legal formalities.",
    icon: FaBuilding,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    id: 2,
    title: "Funding",
    category: "Funding",
    description:
      "Discover funding options like Angel Investors, Venture Capital, Loans, and Government Schemes.",
    icon: FaMoneyBillWave,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    id: 3,
    title: "Legal Compliance",
    category: "Legal",
    description:
      "Understand GST, Trademark, Copyright, Taxation, ROC filings, and startup compliance.",
    icon: FaBalanceScale,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    id: 4,
    title: "Hiring",
    category: "Hiring",
    description:
      "Learn recruitment, HR management, payroll, and building a high-performing startup team.",
    icon: FaUsers,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
  {
    id: 5,
    title: "Marketing",
    category: "Marketing",
    description:
      "Master branding, SEO, digital marketing, content strategy, and customer acquisition.",
    icon: FaBullhorn,
    color: "text-pink-600",
    bg: "bg-pink-100",
  },
  {
    id: 6,
    title: "AI Tools",
    category: "AI Tools",
    description:
      "Explore AI tools that improve productivity, automate tasks, and accelerate business growth.",
    icon: FaRobot,
    color: "text-cyan-600",
    bg: "bg-cyan-100",
  },
  {
    id: 7,
    title: "Business Growth",
    category: "Growth",
    description:
      "Learn scaling strategies, operations, sales, customer retention, and startup expansion.",
    icon: FaChartLine,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },
  {
    id: 8,
    title: "Taxation",
    category: "Taxation",
    description:
      "Understand startup taxes, GST, TDS, Income Tax, and financial planning for businesses.",
    icon: FaFileInvoiceDollar,
    color: "text-red-600",
    bg: "bg-red-100",
  },
];

const TopicsSection = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Explore Topics
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Learn Every Stage Of Building A Startup
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            Browse carefully curated startup guides covering everything from
            company registration to funding, marketing, AI, taxation, hiring,
            and long-term business growth.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {topics.map((topic) => {

            const Icon = topic.icon;

            return (

              <div
                key={topic.id}
                className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${topic.bg} ${topic.color}`}
                >
                  <Icon className="text-3xl" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {topic.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {topic.description}
                </p>

                <Link
                  to={`/topics?category=${encodeURIComponent(topic.category)}`}
                  className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-blue-600 transition hover:gap-3"
                >
                  Explore
                  <HiArrowRight />
                </Link>

              </div>

            );
          })}

        </div>

        {/* Bottom CTA */}

        <div className="relative mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 p-10 text-center text-white shadow-xl sm:p-14">
          <div className="absolute -left-16 -top-20 h-52 w-52 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative">

          <h2 className="text-3xl font-bold">
            Want Personalized Startup Advice?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-50">
            Ask our AI Startup Assistant and get instant answers tailored to
            your entrepreneurial journey.
          </p>

          <Link
            to="/ai-search"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-blue-600 transition hover:scale-105"
          >
            Try AI Search
            <HiArrowRight />
          </Link>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TopicsSection;
