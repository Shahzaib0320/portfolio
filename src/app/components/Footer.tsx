// app/components/Footer.tsx

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#0e0e1a] text-gray-400 py-10 mt-20 border-t border-purple-800">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* 🏠 Site Navigation */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-purple-400 transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-purple-400 transition">About</Link></li>
            <li><Link href="/projects" className="hover:text-purple-400 transition">My Projects</Link></li>
            <li><Link href="/contact" className="hover:text-purple-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* 📫 Contact Info */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:shahzaib@example.com" className="hover:text-purple-400 transition">shahzaib0320hassan@gmail.com</a></li>
            <li>Phone: <a href="tel:+923001234567" className="hover:text-purple-400 transition">+92 320 7558974</a></li>
            <li>Location: Chiniot, Pakistan</li>
          </ul>
        </div>

        {/* 👤 About Developer */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">About Me</h3>
          <p className="text-sm text-gray-400">
            I'm Shahzaib Hassan, a passionate Full Stack Developer specializing in Next.js, AI, and scalable web apps.
          </p>
        </div>
      </div>

      {/* 🔻 Bottom Text */}
      <div className="text-center text-xs text-gray-600 mt-10">
        &copy; {new Date().getFullYear()} Shahzaib Hassan. 
      </div>
    </footer>
  )
}
