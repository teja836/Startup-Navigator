import {
  FaQuoteLeft,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Startup Founder",
    company: "TechNova",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Startup Navigator gave me everything I needed to launch my startup. The AI assistant answered my legal and funding questions instantly, saving me countless hours of research.",
  },
  {
    id: 2,
    name: "Priya Reddy",
    role: "Entrepreneur",
    company: "Growth Labs",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The funding guides and AI recommendations were incredibly helpful. I especially loved the structured articles and startup resources available in one place.",
  },
  {
    id: 3,
    name: "Arjun Patel",
    role: "Business Consultant",
    company: "ScaleUp Solutions",
    image:
      "https://randomuser.me/api/portraits/men/51.jpg",
    review:
      "An excellent platform for entrepreneurs. The UI is modern, the AI responses are useful, and the startup roadmap makes learning easy for beginners.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Testimonials
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Loved By Startup Founders
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Thousands of entrepreneurs trust Startup Navigator to learn,
            validate ideas, build businesses, and grow with confidence.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl"
            >

              {/* Quote */}

              <div className="flex justify-between items-center">

                <FaQuoteLeft className="text-4xl text-blue-100" />

                <div className="flex gap-1">

                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />

                </div>

              </div>

              {/* Review */}

              <p className="mt-8 leading-8 text-slate-600 italic">
                "{item.review}"
              </p>

              {/* User */}

              <div className="mt-auto flex items-center gap-4 pt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover ring-4 ring-blue-100"
                />

                <div>

                  <h4 className="text-lg font-bold text-slate-800">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {item.role}
                  </p>

                  <p className="text-sm font-medium text-blue-600">
                    {item.company}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Banner */}

        <div className="relative mt-24 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-10 py-14 text-center text-white shadow-xl">
          <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-cyan-100/20 blur-3xl" />
          <div className="relative">

          <h2 className="text-4xl font-bold">
            Join Thousands Of Entrepreneurs 🚀
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-blue-100 leading-8">
            Learn faster, make smarter business decisions, and grow your
            startup using expert resources and AI-powered guidance.
          </p>

          <button className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition duration-300 hover:scale-105">

            Get Started Today

            <FaArrowRight />

          </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
