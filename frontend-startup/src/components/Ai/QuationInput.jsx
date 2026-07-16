import { FaArrowUp } from "react-icons/fa";

const QuestionInput = ({ question, setQuestion, onAskAI, loading = false }) => {
  const submitOnEnter = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onAskAI();
    }
  };

  return (
    <div className="shrink-0 border-t border-slate-100 bg-white px-4 pb-5 pt-4 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-end gap-3 rounded-2xl border border-slate-300 bg-white p-2 shadow-sm transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50">
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={submitOnEnter}
            rows={1}
            maxLength={500}
            placeholder="Message Startup AI..."
            aria-label="Message Startup AI"
            className="max-h-36 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => onAskAI()}
            disabled={!question.trim() || loading}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            <FaArrowUp />
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-slate-400">Startup AI can make mistakes. Verify important legal, financial, and tax information.</p>
      </div>
    </div>
  );
};

export default QuestionInput;
