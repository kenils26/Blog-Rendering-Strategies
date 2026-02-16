import "./globals.css";

export const metadata = {
  title: "Blog Platform",
  description: "Modern Blog Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>

      <body className="bg-gray-50 text-gray-800 min-h-screen">
        {/* Navbar */}
        <nav className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">
              BlogPlatform
            </h1>

            <div className="space-x-6 text-gray-600 font-medium">
              <a href="/" className="hover:text-blue-500 transition">
                Home
              </a>
              <a href="/about" className="hover:text-blue-500 transition">
                About
              </a>
              <a href="/login" className="hover:text-blue-500 transition">
                Login
              </a>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="max-w-5xl mx-auto px-6 py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-10">
          <div className="max-w-6xl mx-auto px-6 py-6 text-center text-gray-500">
            © {new Date().getFullYear()} BlogPlatform. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
