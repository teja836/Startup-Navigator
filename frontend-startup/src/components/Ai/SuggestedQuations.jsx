import { FaBalanceScale, FaBullhorn, FaMoneyBillWave, FaRocket } from "react-icons/fa";

const suggestions = [
  { icon: FaRocket, label: "Register a startup", prompt: "How do I register a startup in India?" },
  { icon: FaMoneyBillWave, label: "Find funding", prompt: "How can I raise funding for my startup?" },
  { icon: FaBalanceScale, label: "Understand compliance", prompt: "What legal compliances should I follow?" },
  { icon: FaBullhorn, label: "Plan marketing", prompt: "What marketing strategy should an early startup use?" },
];

const SuggestedQuestions = ({ onSelect }) => (
  <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
    {suggestions.map(({ icon: Icon, label, prompt }) => (
      <button key={label} type="button" onClick={() => onSelect(prompt)} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700">
        <Icon className="text-blue-600" />
        {label}
      </button>
    ))}
  </div>
);

export default SuggestedQuestions;
