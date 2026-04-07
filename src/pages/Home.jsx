
import PostCard from "../components/PostCard";

export default function Home() {
  const posts = [
    { id: 1, title: "First Post", desc: "Modern UI with Tailwind" },
    { id: 2, title: "Second Post", desc: "Reusable components" }
  ];

  return (
    <div className="p-6 grid md:grid-cols-2 gap-6">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
