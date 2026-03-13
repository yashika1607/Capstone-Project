import { useEffect, useState } from "react";
import AnimatedBanner from "../components/AnimatedBanner";
import BestSeller from "../components/BestSeller";
import Category from "../components/Category";
import NewsLetter from "../components/NewsLetter";
import Dummy from "../components/Dummy"
import BlogCard from "../componentsBlogs/BlogCard";
import { blogAPI } from "../services/api";
const Home = () => {
  const [latestBlogs, setLatestBlogs] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await blogAPI.getLatestBlogs(5);
        setLatestBlogs((res.data?.blogs || []).slice(0, 5));
      } catch {
        setLatestBlogs([]);
      }
    };
    load();
  }, []);
  return (
    <div className="mt-10">
      <AnimatedBanner />
      <Category />
      <BestSeller />
      <Dummy/>
      {latestBlogs.length > 0 && (
        <div style={{ marginTop: 32, padding: "0 32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 style={{ margin: 0, fontSize: 24 }}>Latest Blogs</h2>
          </div>
          <div className="no-scrollbar" style={{display:"flex",gap:24,overflowX:"auto",padding:"8px 8px 12px 8px",scrollSnapType:"x mandatory",WebkitOverflowScrolling:"touch"}}>
            {latestBlogs.map((b) => (
              <div
                key={b._id}
                style={{
                  flex: "0 0 340px",
                  scrollSnapAlign: "start",
                }}
              >
                <BlogCard blog={b} />
              </div>
            ))}
          </div>
        </div>
      )}
      <NewsLetter />
    </div>
  );
};
export default Home;
