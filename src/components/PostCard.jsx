
export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 hover:shadow-xl transition">
      <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
      <p className="text-gray-600">{post.desc}</p>
    </div>
  );
}
