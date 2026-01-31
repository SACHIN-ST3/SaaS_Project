import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-100">
        
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white p-4 hidden md:block">
          <h2 className="text-2xl font-bold mb-6">SaaS</h2>
          <nav className="space-y-4">
            <a href="/dashboard" className="block hover:text-gray-300">
              Dashboard
            </a>
            <a href="/login" className="block hover:text-gray-300">
              Login
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>

      </body>
    </html>
  );
}

