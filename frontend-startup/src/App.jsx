import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./layouts/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Topics from "./pages/Topics.jsx";
import AISearch from "./pages/AISearch.jsx";
import TopicArticles from "./pages/TopicArticles.jsx";
import ArticleDetail from "./pages/ArticleDetail.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topics/:topicId" element={<TopicArticles />} />
          <Route path="/articles/:articleId" element={<ArticleDetail />} />
          <Route path="/ai-search" element={<AISearch />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
