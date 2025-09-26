import Image from 'next/image'
import Link from 'next/link'

const skills = [
  {
    title: 'Generative AI Developer',
    description: 'Creating AI-integrated, user-friendly websites.',
    icon: '/ai.png',
  },
  {
    title: 'Next Js Developer',
    description: 'Building dynamic responsive web apps with React.',
    icon: '/Nextjs.jpg',
  },
  {
    title: 'Backend Developer',
    description: 'Server-side apps using FastAPI, Postgres, Python.',
    icon: '/Backend.jpg',
  },
  {
    title: 'React Js Developer',
    description: 'Crafting UI with React and Tailwind for smooth UX.',
    icon: '/React.jpg',
  },
]

export default function HomePage() {
  return (
    <main className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">

      {/* ✅ HERO SECTION */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 py-20 max-w-7xl mx-auto">
        <div className="max-w-xl space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I'm <span className="text-purple-400">Shahzaib Hassan</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300">
            Full Stack Web Developer
          </h2>
          <p className="text-gray-400">
            I build beautiful and scalable web applications using Next.js, TypeScript, and Tailwind CSS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/resume.pdf"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded shadow transition"
              download
            >
              Download Resume
            </Link>
            <Link
              href="/contact"
              className="border border-purple-400 text-purple-400 hover:bg-purple-800 px-6 py-3 rounded transition"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <Image
            src="/profilepic.jpg"
            alt="Profile"
            width={350}
            height={350}
            className="rounded-full border-4 border-purple-500 shadow-lg"
          />
        </div>
      </section>

      {/* ✅ OVERVIEW SECTION */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-purple-300 uppercase tracking-widest">Introduction</p>
          <h2 className="text-4xl font-bold">Overview.</h2>
          <p className="text-gray-300 mt-4 max-w-3xl mx-auto">
            I’m a skilled Generative AI developer with experience in OpenAI, GPTs, Chatbots, AI Agents,
            LLMs, TypeScript, Python, React, FastAPI, and Next.js. I create efficient and scalable web solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#1a1a2e] border border-purple-500 rounded-xl p-6 text-center hover:shadow-2xl transition"
            >
              <div className="flex justify-center mb-4">
                <Image
                  src={skill.icon}
                  alt={skill.title}
                  width={200}
                  height={200}
                  className="rounded"
                />
              </div>
              <h3 className="text-lg font-bold">{skill.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{skill.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ CONTACT INFO SECTION (Just before footer) */}
      <section className="px-6 py-16 max-w-6xl mx-auto bg-[#111122] rounded-xl mt-12">
        <div className="text-center mb-8">
          <p className="text-purple-300 uppercase tracking-widest">Get In Touch</p>
          <h2 className="text-4xl font-bold">Contact Info.</h2>
          <p className="text-gray-300 mt-4 max-w-3xl mx-auto">
            Feel free to reach out for collaborations or just a friendly hello!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="bg-[#1a1a2e] p-6 rounded-lg border border-purple-600 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-400">shahzaib0320hassan@gmail.com</p>
          </div>
          <div className="bg-[#1a1a2e] p-6 rounded-lg border border-purple-600 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-gray-400">+92 320 7558974</p>
          </div>
          <div className="bg-[#1a1a2e] p-6 rounded-lg border border-purple-600 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-400">Chiniot, Pakistan</p>
          </div>
        </div>
      </section>

      {/* ✅ FOOTER SECTION (add your real footer here if needed) */}
      <footer className="text-center py-6 text-gray-500 mt-10">
        &copy; {new Date().getFullYear()} Shahzaib Hassan. All rights reserved.
      </footer>
    </main>
  )
}
