import Image from 'next/image'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white px-6 py-20 max-w-7xl mx-auto">
      <section className="max-w-6xl mx-auto bg-[#1a1a2e] rounded-xl shadow-lg p-12 flex flex-col md:flex-row items-center md:items-start gap-12">
        {/* Left Side - Text Content */}
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold mb-6 text-purple-400">About Me</h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Hello! I’m <span className="text-purple-400 font-semibold">Shahzaib Hassan</span>, a passionate Full Stack Web Developer with expertise in building scalable and efficient web applications using Next.js, TypeScript, Tailwind CSS, and more.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            With experience in both frontend and backend technologies, I love creating user-friendly, dynamic, and performant applications. My key skills include React, Next.js, FastAPI, Python, and Generative AI technologies. I’m committed to continuous learning and delivering quality solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Technical Skills */}
            <div>
              <h2 className="text-3xl font-semibold mb-4 text-purple-400">Technical Skills</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Next.js & React (TypeScript)</li>
                <li>Tailwind CSS & Responsive Design</li>
                <li>Backend: FastAPI, Python, PostgreSQL</li>
                <li>Generative AI: OpenAI GPTs, AI Agents</li>
                <li>Version Control: Git & GitHub</li>
                <li>REST APIs & Server-side Development</li>
              </ul>
            </div>

            {/* Personal Traits */}
            <div>
              <h2 className="text-3xl font-semibold mb-4 text-purple-400">Personal Traits</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Problem Solver & Critical Thinker</li>
                <li>Strong Communicator & Team Player</li>
                <li>Detail-Oriented & Quality-Focused</li>
                <li>Passionate about Emerging Technologies</li>
                <li>Continuous Learner & Self-Motivated</li>
                <li>Open to Collaboration & New Challenges</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 text-center md:text-left">
            <a
              href="/resume.pdf"
              className="inline-block bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold shadow-lg transition text-white"
              download
            >
              Download My Resume
            </a>
          </div>
        </div>

        {/* Right Side - Profile Picture */}
        <div className="flex-shrink-0">
          <Image
            src="/profilepic.jpg" // Make sure this image is in your public folder
            alt="Shahzaib Hassan"
            width={300}
            height={300}
            className="rounded-full border-4 border-purple-500 shadow-lg object-cover"
          />
        </div>
      </section>
    </main>
  )
}
