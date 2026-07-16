import { useState } from "react";

import ChatHeader from "../components/Ai/ChatHeader";
import QuestionInput from "../components/Ai/QuationInput";
import SuggestedQuestions from "../components/Ai/SuggestedQuations";
import LoadingAnimation from "../components/Ai/LoadingAnimation";
import AnswerCard from "../components/Ai/AnswerCard";
import SearchHistory from "../components/Ai/SearchHistory";

const createMockResponse = (question) => `For your question, "${question}", here is a practical way to approach it:\n\n1. Clearly define the customer problem and speak with potential users.\n2. Turn the strongest insight into a small, testable MVP.\n3. Set one measurable goal for the next 30 days, such as interviews, sign-ups, or paying customers.\n4. Keep legal, tax, and financial records organised from the beginning.\n5. Use the feedback to decide what to build next before investing heavily.\n\nStart small, validate quickly, and improve from real customer feedback.`;

const AISearch = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [bookmarkedAnswers, setBookmarkedAnswers] = useState([]);

  const askQuestion = (value = question) => {
    const askedQuestion = value.trim();
    if (!askedQuestion || loading) return;

    const userMessage = { id: crypto.randomUUID(), role: "user", content: askedQuestion };
    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setLoading(true);

    window.setTimeout(() => {
      const answer = createMockResponse(askedQuestion);
      const assistantMessage = { id: crypto.randomUUID(), role: "assistant", content: answer };

      setMessages((current) => [...current, assistantMessage]);
      setHistory((current) => [
        { id: crypto.randomUUID(), question: askedQuestion, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
        ...current.filter((item) => item.question !== askedQuestion),
      ]);
      setLoading(false);
    }, 900);
  };

  const startNewChat = () => {
    setMessages([]);
    setQuestion("");
    setLoading(false);
  };

  const toggleBookmark = (answer) => {
    setBookmarkedAnswers((current) =>
      current.includes(answer) ? current.filter((item) => item !== answer) : [...current, answer]
    );
  };

  return (
    <div className="min-h-screen bg-white pt-20 text-slate-800">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-screen-2xl">
        <SearchHistory
          history={history}
          onNewChat={startNewChat}
          onSelectQuestion={setQuestion}
          removeHistory={(id) => setHistory((current) => current.filter((item) => item.id !== id))}
          clearHistory={() => setHistory([])}
          mobileOpen={mobileHistoryOpen}
          onCloseMobile={() => setMobileHistoryOpen(false)}
        />

        <main className="flex min-w-0 flex-1 flex-col bg-white">
          <ChatHeader onNewChat={startNewChat} onOpenHistory={() => setMobileHistoryOpen(true)} />

          <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
            <div className="mx-auto w-full max-w-3xl space-y-7">
              {messages.length === 0 ? (
                <div className="pt-12 sm:pt-20">
                  <div className="text-center">
                    <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">How can I help with your startup?</h1>
                    <p className="mt-3 text-slate-500">Ask about planning, funding, compliance, growth, or building your first product.</p>
                  </div>
                  <SuggestedQuestions onSelect={askQuestion} />
                </div>
              ) : (
                messages.map((message) =>
                  message.role === "user" ? (
                    <div key={message.id} className="flex justify-end">
                      <p className="max-w-[85%] rounded-3xl bg-blue-600 px-5 py-3 text-white shadow-sm">{message.content}</p>
                    </div>
                  ) : (
                    <AnswerCard
                      key={message.id}
                      answer={message.content}
                      isBookmarked={bookmarkedAnswers.includes(message.content)}
                      onBookmark={() => toggleBookmark(message.content)}
                    />
                  )
                )
              )}

              {loading && <LoadingAnimation />}
            </div>
          </div>

          <QuestionInput question={question} setQuestion={setQuestion} onAskAI={askQuestion} loading={loading} />
        </main>
      </div>
    </div>
  );
};

export default AISearch;
