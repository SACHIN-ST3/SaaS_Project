export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4 hidden md:block">
      <h2 className="text-xl font-bold mb-4">SaaS</h2>
      <ul className="space-y-2">
        <li>Dashboard</li>
        <li>Analytics</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}

