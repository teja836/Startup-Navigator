import {
  FaBuilding,
  FaMoneyCheckAlt,
  FaBalanceScale,
  FaUsers,
  FaBullhorn,
  FaRobot,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    title: "Company Registration",
    description:
      "Learn business registration, company structures, licenses, documentation, and legal setup for launching your startup.",
    icon: FaBuilding,
    bgColor: "bg-blue-100",
    textColor: "text-blue-600",
    hoverColor: "group-hover:bg-blue-600",
    hoverBorder: "hover:border-blue-500",
  },
  {
    id: 2,
    title: "Funding & Investment",
    description:
      "Explore angel investors, venture capital, government grants, fundraising strategies, and startup finance planning.",
    icon: FaMoneyCheckAlt,
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    hoverColor: "group-hover:bg-green-600",
    hoverBorder: "hover:border-green-500",
  },
  {
    id: 3,
    title: "Legal & Compliance",
    description:
      "Understand GST, taxation, compliance, intellectual property, trademarks, and startup legal requirements.",
    icon: FaBalanceScale,
    bgColor: "bg-purple-100",
    textColor: "text-purple-600",
    hoverColor: "group-hover:bg-purple-600",
    hoverBorder: "hover:border-purple-500",
  },
  {
    id: 4,
    title: "Hiring & Team Building",
    description:
      "Learn how to hire talented employees, build strong teams, improve collaboration, and grow your company culture.",
    icon: FaUsers,
    bgColor: "bg-orange-100",
    textColor: "text-orange-600",
    hoverColor: "group-hover:bg-orange-600",
    hoverBorder: "hover:border-orange-500",
  },
  {
    id: 5,
    title: "Branding & Marketing",
    description:
      "Discover branding strategies, digital marketing, SEO, social media, customer acquisition, and product positioning.",
    icon: FaBullhorn,
    bgColor: "bg-pink-100",
    textColor: "text-pink-600",
    hoverColor: "group-hover:bg-pink-600",
    hoverBorder: "hover:border-pink-500",
  },
  {
    id: 6,
    title: "AI Startup Assistant",
    description:
      "Ask startup-related questions and receive AI-powered answers using your application's knowledge base.",
    icon: FaRobot,
    bgColor: "bg-cyan-100",
    textColor: "text-cyan-600",
    hoverColor: "group-hover:bg-cyan-600",
    hoverBorder: "hover:border-cyan-500",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Our Features
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Everything You Need To Build A Successful Startup
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            Learn every stage of building a startup—from registration and
            funding to AI tools, marketing, hiring, and long-term business
            growth.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className={`group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${feature.hoverBorder}`}
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${feature.bgColor} ${feature.textColor} transition group-hover:text-white ${feature.hoverColor}`}
                >
                  <Icon className="text-3xl" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
