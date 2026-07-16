import {
  FaSearch,
  FaRobot,
  FaBookOpen,
  FaRocket,
} from "react-icons/fa";

const steps = [
  {
    id: "01",
    title: "Explore Startup Topics",
    description:
      "Browse expertly curated guides on company registration, funding, legal compliance, branding, taxation, hiring, marketing, and more.",
    icon: FaSearch,
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    id: "02",
    title: "Ask Our AI Assistant",
    description:
      "Get instant answers to your startup questions using our AI-powered knowledge base and intelligent search.",
    icon: FaRobot,
    bgColor: "bg-cyan-100",
    iconColor: "text-cyan-600",
  },
  {
    id: "03",
    title: "Learn & Plan",
    description:
      "Read practical articles, explore business resources, and build a roadmap for launching your startup successfully.",
    icon: FaBookOpen,
    bgColor: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    id: "04",
    title: "Launch & Grow",
    description:
      "Apply what you've learned to register your company, raise funding, build your team, and grow your business.",
    icon: FaRocket,
    bgColor: "bg-orange-100",
    iconColor: "text-orange-600",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
            How It Works
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Build Your Startup In Four Simple Steps
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-slate-600 leading-8">
            Startup Navigator simplifies the entrepreneurial journey by guiding
            you through every stage—from learning the basics to launching and
            growing your business.
          </p>

        </div>

        {/* Steps */}

        <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

          {steps.map((step) => {

            const Icon = step.icon;

            return (

              <div
                key={step.id}
                className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* Step Number */}

                <div className="absolute right-6 top-6 text-5xl font-bold text-slate-100">
                  {step.id}
                </div>

                {/* Icon */}

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.bgColor}`}
                >
                  <Icon className={`text-3xl ${step.iconColor}`} />
                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-bold text-slate-800">
                  {step.title}
                </h3>

                {/* Description */}

                <p className="mt-4 leading-7 text-slate-600">
                  {step.description}
                </p>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="relative mt-24 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-900 to-indigo-900 px-10 py-12 text-center text-white shadow-xl">
          <div className="absolute -left-12 top-0 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -right-10 -bottom-16 h-52 w-52 rounded-full bg-cyan-300/15 blur-3xl" />
          <div className="relative">

          <h3 className="text-3xl font-bold">
            From Idea To Successful Startup 🚀
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-slate-300 leading-8">
            Whether you're just starting or scaling your business, Startup
            Navigator provides practical guidance, AI-powered assistance,
            expert resources, and actionable insights every step of the way.
          </p>

          <button className="mt-8 rounded-xl bg-blue-600 px-8 py-4 font-semibold transition duration-300 hover:bg-blue-700">
            Start Your Journey
          </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
