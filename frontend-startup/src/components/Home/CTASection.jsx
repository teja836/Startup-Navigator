import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaRocket,
  FaRobot,
  FaCheckCircle,
} from "react-icons/fa";

const CTASection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 px-8 py-16 shadow-2xl lg:px-16">

          {/* Background Blur */}

          <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-white/20 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl"></div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">

            {/* Left */}

            <div>

              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white">
                <FaRocket />
                Ready To Launch?
              </span>

              <h2 className="mt-6 text-4xl md:text-5xl font-bold leading-tight text-white">
                Turn Your Startup
                <br />
                Idea Into Reality
              </h2>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Learn everything about starting, funding, growing, and managing
                a successful startup with AI-powered guidance and expert
                resources.
              </p>

              {/* Features */}

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3 text-white">
                  <FaCheckCircle className="text-green-300" />
                  <span>AI Powered Startup Assistant</span>
                </div>

                <div className="flex items-center gap-3 text-white">
                  <FaCheckCircle className="text-green-300" />
                  <span>100+ Startup Learning Resources</span>
                </div>

                <div className="flex items-center gap-3 text-white">
                  <FaCheckCircle className="text-green-300" />
                  <span>Expert Articles & Business Guides</span>
                </div>

              </div>

              {/* Buttons */}

              <div className="mt-10 flex flex-col sm:flex-row gap-4">

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition duration-300 hover:scale-105 hover:bg-blue-50"
                >
                  Get Started
                  <FaArrowRight />
                </Link>

                <Link
                  to="/ai-search"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/80 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-600"
                >
                  <FaRobot />
                  Ask AI
                </Link>

              </div>

            </div>

            {/* Right */}

            <div>

              <div className="rounded-3xl bg-white p-8 shadow-2xl">

                <h3 className="text-2xl font-bold text-slate-800">
                  Why Choose Startup Navigator?
                </h3>

                <div className="mt-8 space-y-6">

                  <div className="rounded-2xl bg-blue-50 p-5">

                    <h4 className="font-bold text-blue-700">
                      Smart AI Guidance
                    </h4>

                    <p className="mt-2 text-slate-600">
                      Get instant answers to startup-related questions using our
                      AI-powered knowledge base.
                    </p>

                  </div>

                  <div className="rounded-2xl bg-green-50 p-5">

                    <h4 className="font-bold text-green-700">
                      Practical Learning
                    </h4>

                    <p className="mt-2 text-slate-600">
                      Learn funding, legal compliance, hiring, branding,
                      taxation, and business growth with real-world examples.
                    </p>

                  </div>

                  <div className="rounded-2xl bg-orange-50 p-5">

                    <h4 className="font-bold text-orange-700">
                      Complete Startup Roadmap
                    </h4>

                    <p className="mt-2 text-slate-600">
                      Everything you need—from idea validation to scaling your
                      business—is available in one platform.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom Statistics */}

          <div className="relative z-10 mt-16 border-t border-white/20 pt-10">

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

              <div>
                <h3 className="text-4xl font-bold text-white">100+</h3>
                <p className="mt-2 text-blue-100">
                  Startup Articles
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">50+</h3>
                <p className="mt-2 text-blue-100">
                  AI Resources
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">10K+</h3>
                <p className="mt-2 text-blue-100">
                  Entrepreneurs
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">24/7</h3>
                <p className="mt-2 text-blue-100">
                  AI Assistance
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CTASection;
