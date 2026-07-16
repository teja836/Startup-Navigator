import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaBookOpen, FaCalendarAlt, FaUser } from "react-icons/fa";
import topicsData from "../data/topicsData";
import articlesData from "../data/articlesData";

const TopicArticles = () => {
  const { topicId } = useParams();
  const topic = topicsData.find((item) => item.id === Number(topicId));
  if (!topic) return <div className="min-h-screen bg-slate-50 px-6 pb-20 pt-32 text-center"><h1 className="text-2xl font-bold text-slate-800">Topic not found</h1><Link to="/topics" className="mt-5 inline-block text-blue-600">Back to topics</Link></div>;

  const articles = articlesData.filter((article) => article.category === topic.category && article.status === "Published");

  return <div className="min-h-screen bg-slate-50 pb-20 pt-28"><div className="mx-auto max-w-5xl px-6">
    <Link to={`/topics?category=${encodeURIComponent(topic.category)}`} className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"><FaArrowLeft /> Back to topics</Link>
    <header className="mt-7 overflow-hidden rounded-3xl bg-slate-900 p-8 text-white sm:p-12"><span className="rounded-full bg-white/15 px-3 py-1 text-sm">{topic.category}</span><h1 className="mt-5 text-3xl font-bold sm:text-4xl">{topic.title}</h1><p className="mt-4 max-w-2xl leading-7 text-slate-300">{topic.description}</p></header>
    <section className="mt-10"><div className="flex items-center gap-3"><FaBookOpen className="text-blue-600" /><h2 className="text-2xl font-bold text-slate-800">Articles ({articles.length})</h2></div>
      {articles.length === 0 ? <p className="mt-5 rounded-2xl bg-white p-6 text-slate-500 shadow-sm">No published articles are available in this topic yet.</p> : <div className="mt-5 grid gap-6 sm:grid-cols-2">{articles.map((article) => <article key={article.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><img src={article.featuredImage} alt="" className="h-44 w-full object-cover" /><div className="p-6"><p className="text-sm font-medium text-blue-600">{article.category}</p><h3 className="mt-2 text-xl font-bold text-slate-800">{article.title}</h3><p className="mt-3 leading-6 text-slate-600">{article.shortDescription}</p><div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500"><span className="flex items-center gap-1"><FaUser /> {article.author}</span><span className="flex items-center gap-1"><FaCalendarAlt /> {article.updatedDate}</span></div><Link to={`/articles/${article.id}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600 hover:gap-3">Read article <FaArrowRight /></Link></div></article>)}</div>}
    </section>
  </div></div>;
};

export default TopicArticles;
