import {
  FaThLarge,
  FaBuilding,
  FaMoneyBillWave,
  FaBalanceScale,
  FaUsers,
  FaBullhorn,
  FaRobot,
  FaChartLine,
  FaFileInvoiceDollar,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    name: "All",
    icon: FaThLarge,
  },
  {
    id: 2,
    name: "Registration",
    icon: FaBuilding,
  },
  {
    id: 3,
    name: "Funding",
    icon: FaMoneyBillWave,
  },
  {
    id: 4,
    name: "Legal",
    icon: FaBalanceScale,
  },
  {
    id: 5,
    name: "Hiring",
    icon: FaUsers,
  },
  {
    id: 6,
    name: "Marketing",
    icon: FaBullhorn,
  },
  {
    id: 7,
    name: "AI Tools",
    icon: FaRobot,
  },
  {
    id: 8,
    name: "Growth",
    icon: FaChartLine,
  },
  {
    id: 9,
    name: "Taxation",
    icon: FaFileInvoiceDollar,
  },
];

const CategoryFilter = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <section className="bg-white py-10">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold text-slate-800">
            Browse Categories
          </h2>

          <p className="hidden md:block text-slate-500">
            Select a category to explore articles
          </p>

        </div>

        {/* Categories */}

        <div className="flex gap-4 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible scrollbar-hide">

          {categories.map((category) => {

            const Icon = category.icon;

            const active =
              selectedCategory === category.name;

            return (

              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setSelectedCategory(category.name)
                }
                className={`flex items-center gap-3 whitespace-nowrap rounded-2xl border px-6 py-3 font-medium transition duration-300

                ${
                  active
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg"
                    : "bg-white border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600 hover:shadow-md"
                }`}
              >
                <Icon className="text-lg" />

                {category.name}

              </button>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default CategoryFilter;
