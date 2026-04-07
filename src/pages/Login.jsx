
export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white p-8 rounded-2xl shadow w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
        <input className="w-full border p-2 mb-3 rounded" placeholder="Email" />
        <input className="w-full border p-2 mb-4 rounded" type="password" placeholder="Password" />
        <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
          Sign In
        </button>
      </div>
    </div>
  );
}
