// src/app/projects/page.tsx

'use client'
import Image from 'next/image'
import Link from 'next/link'

const projects = [
  {
    title: 'A Ecommerce store ',
    description: 'A conversational chatbot using OpenAI API with memory and context.',
    image: '/mystore.png',
    link: 'https://store-dbdnitceq-shahzaibhassans-projects.vercel.app/'
  },
  {
    title: 'Blog website',
    description: 'A fully responsive portfolio built with Next.js, Tailwind CSS, and TypeScript.',
    image: '/contact.jpg',
    link: 'https://github.com/Shahzaib0320/project102'
  },
  {
    title: 'Medical website',
    description: 'A developer blog supporting Markdown, code highlighting, and SEO.',
    image: '/medical.jpg',
    link: 'https://github.com/Shahzaib0320/project100'
  },
  {
    title: 'Biggner Coding PLatform',
    description: 'Full-stack store with cart, checkout, admin panel and Stripe integration.',
    image: '/coding.avif',
    link: 'https://github.com/Shahzaib0320/project84'
  },
  {
    title: 'Bloging Website',
    description: 'Generate images using OpenAI DALL·E API with live preview and download.',
    image: '/blog.webp',
    link: 'https://github.com/Shahzaib0320/project87'
  },
  {
    title: 'Digital SEO Agency',
    description: 'Organize your daily tasks with this full-stack Next.js + FastAPI app.',
    image: '/agency.webp',
    link: 'https://github.com/Shahzaib0320/project75'
  }
]


export default function ProjectsPage() {
  return (
    <main className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white min-h-screen px-6 py-20">

      {/* ✅ Heading */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">My Projects</h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Here are some of the cool projects I’ve worked on — from AI chatbots to full-stack apps.
        </p>
      </div>

      {/* ✅ Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#1a1a2e] rounded-xl overflow-hidden shadow-lg border border-purple-700 hover:scale-105 hover:shadow-purple-500/30 transition duration-300"
          >
            <Image
              src={project.image}
              alt={project.title}
              width={500}
              height={300}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{project.description}</p>
              <Link
                href={project.link}
                target="_blank"
                className="inline-block px-4 py-2 text-sm bg-purple-600 hover:bg-purple-700 rounded text-white transition"
              >
                View Project
              </Link>
            </div>
          </div>
        ))}

      </div>
    </main>
  )
}
