import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaCalendarAlt, FaTag, FaUser } from "react-icons/fa";
import articlesData from "../data/articlesData";

const ArticleDetail = () => {
  const { articleId } = useParams();
  const article = articlesData.find((item) => item.id === Number(articleId) && item.status === "Published");
  if (!article) return <div className="min-h-screen bg-slate-50 px-6 pb-20 pt-32 text-center"><h1 className="text-2xl font-bold text-slate-800">Article not found</h1><Link to="/topics" className="mt-5 inline-block text-blue-600">Back to topics</Link></div>;

  return <article className="min-h-screen bg-slate-50 pb-20 pt-28"><div className="mx-auto max-w-3xl px-6">
    <Link to="/topics" className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"><FaArrowLeft /> All topics</Link>
    <p className="mt-8 text-sm font-semibold text-blue-600">{article.category}</p><h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">{article.title}</h1><p className="mt-5 text-lg leading-8 text-slate-600">{article.shortDescription}</p>
    <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500"><span className="flex items-center gap-2"><FaUser /> {article.author}</span><span className="flex items-center gap-2"><FaCalendarAlt /> Created {article.createdDate}</span><span>Updated {article.updatedDate}</span></div>
    <img src={article.featuredImage} alt={article.title} className="mt-8 h-72 w-full rounded-3xl object-cover shadow-lg" />
    <div className="mt-10 whitespace-pre-line text-lg leading-8 text-slate-700">{article.mainContent}</div>
    <div className="mt-10 border-t border-slate-200 pt-6"><p className="flex items-center gap-2 text-sm font-semibold text-slate-700"><FaTag /> Tags</p><div className="mt-3 flex flex-wrap gap-2">{article.tags.map((tag) => <span key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">#{tag}</span>)}</div></div>
  </div></article>;
};

export default ArticleDetail;
