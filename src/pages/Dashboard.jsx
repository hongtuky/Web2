
export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-2xl shadow">Posts</div>
        <div className="bg-green-500 text-white p-6 rounded-2xl shadow">Users</div>
        <div className="bg-purple-500 text-white p-6 rounded-2xl shadow">Stats</div>
      </div>
    </div>
  );
}
