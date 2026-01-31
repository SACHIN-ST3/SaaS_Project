export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-4 rounded shadow">Users</div>
      <div className="bg-white p-4 rounded shadow">Revenue</div>
      <div className="bg-white p-4 rounded shadow">Growth</div>
    </div>
  );
}

