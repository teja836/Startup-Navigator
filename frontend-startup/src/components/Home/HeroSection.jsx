import {
  FaArrowRight,
  FaRobot,
  FaRocket,
  FaUsers,
  FaBookOpen,
} from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden from-slate-50 via-blue-50 to-cyan-50 pt-32 pb-20">
      {/* Background Blur */}
      <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* LEFT CONTENT */}

          <div>
            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-blue-700 text-sm font-semibold mb-6">
              <FaRocket />
              Trusted by Startup Founders
            </div>

            {/* Heading */}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
              Build Your
              <span className="block text-blue-600">Dream Startup</span>
              With AI Guidance
            </h1>

            {/* Description */}

            <p className="mt-6 text-lg text-slate-600 leading-8 max-w-xl">
              Startup Navigator helps entrepreneurs learn company registration,
              funding, legal compliance, branding, hiring, taxation, AI tools,
              fundraising, and business growth—all in one place.
            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-white font-semibold shadow-lg transition duration-300 hover:bg-blue-700 hover:scale-105">
                Explore Topics
                <FaArrowRight />
              </button>

              <button className="flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition duration-300 hover:border-blue-600 hover:text-blue-600">
                <FaRobot />
                Ask AI
              </button>
            </div>

            {/* Statistics */}

            <div className="mt-14 grid grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white p-5 shadow-lg">
                <h2 className="text-3xl font-bold text-blue-600">100+</h2>

                <p className="mt-2 text-sm text-slate-500">Startup Guides</p>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-lg">
                <h2 className="text-3xl font-bold text-cyan-600">50+</h2>

                <p className="mt-2 text-sm text-slate-500">AI Resources</p>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-lg">
                <h2 className="text-3xl font-bold text-green-600">10K+</h2>

                <p className="mt-2 text-sm text-slate-500">Entrepreneurs</p>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}

          <div className="relative">
            {/* Main Card */}

            <div className="rounded-3xl bg-white p-8 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-800">
                  AI Startup Assistant
                </h3>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Online
                </span>
              </div>

              <div className="mt-8 space-y-5">
                <div className="rounded-xl bg-slate-100 p-4">
                  <p className="text-slate-700">
                    💬 How do I register my startup in India?
                  </p>
                </div>

                <div className="rounded-xl bg-blue-600 p-5 text-white">
                  <p className="leading-7">
                    Start by selecting your business structure, reserve your
                    company name, complete MCA registration, obtain PAN/TAN,
                    apply for GST (if applicable), and open a business bank
                    account.
                  </p>
                </div>
              </div>

              {/* Bottom Cards */}

              <div className="mt-10 grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-blue-50 p-4 text-center">
                  <FaBookOpen className="mx-auto text-2xl text-blue-600" />

                  <p className="mt-2 text-sm font-medium text-slate-700">
                    Articles
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-4 text-center">
                  <FaUsers className="mx-auto text-2xl text-green-600" />

                  <p className="mt-2 text-sm font-medium text-slate-700">
                    Community
                  </p>
                </div>

                <div className="rounded-xl bg-cyan-50 p-4 text-center">
                  <FaRobot className="mx-auto text-2xl text-cyan-600" />

                  <p className="mt-2 text-sm font-medium text-slate-700">
                    AI Help
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Decorative Cards */}

            <div className="absolute -left-8 top-10 hidden lg:block rounded-xl bg-white px-5 py-3 shadow-xl">
              <p className="font-semibold text-slate-700">🚀 Funding Tips</p>
            </div>

            <div className="absolute -right-8 bottom-12 hidden lg:block rounded-xl bg-white px-5 py-3 shadow-xl">
              <p className="font-semibold text-slate-700">📈 Business Growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
