'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Backend integration ya email service add karna baad mein
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black px-6 py-20 text-white flex flex-col items-center max-w-7xl mx-auto">
      <h1 className="text-5xl font-extrabold text-purple-400 mb-12">Get in Touch</h1>

      <div className="flex flex-col md:flex-row gap-12 w-full">
        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 bg-[#1a1a2e] rounded-xl p-10 shadow-lg max-w-xl mx-auto space-y-8 transition-opacity duration-700 ease-in-out"
          style={{ opacity: submitted ? 0.7 : 1 }}
        >
          <div>
            <label htmlFor="name" className="block mb-2 font-semibold text-gray-300">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-md bg-gray-900 border border-purple-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-2 font-semibold text-gray-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-md bg-gray-900 border border-purple-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block mb-2 font-semibold text-gray-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-md bg-gray-900 border border-purple-700 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none"
              placeholder="Write your message here..."
            />
          </div>

          <button
            type="submit"
            disabled={submitted}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:from-indigo-600 hover:to-purple-600 focus:outline-none focus:ring-4 focus:ring-purple-500 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            <span className="absolute left-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300">
              →
            </span>
            <span className="relative">Send Message</span>
          </button>

          {submitted && (
            <div className="mt-6 flex items-center space-x-2 text-green-400 font-semibold">
              <span className="text-green-400 text-xl">✔️</span>
              <span>Thank you! I'll get back to you soon.</span>
            </div>
          )}
        </form>

        {/* Contact Info Section */}
        <aside className="flex-1 bg-[#1a1a2e] rounded-xl p-10 shadow-lg max-w-md mx-auto text-gray-300">
          <h2 className="text-3xl font-bold mb-6 text-purple-400">Contact Info</h2>
          <p className="mb-4">
            <strong>Email:</strong>{' '}
            <a
              href="mailto:shahzaib@example.com"
              className="underline hover:text-purple-600 transition"
            >
              shahzaib0320hassan@gmail.com
            </a>
          </p>
          <p className="mb-4">
            <strong>Phone:</strong>{' '}
            <a href="tel:+1234567890" className="underline hover:text-purple-600 transition">
              +92 320 7558974
            </a>
          </p>
          <p className="mb-4">
            <strong>Address:</strong> Post Office Ahmad Nagar Tehsil Lalian District Chiniot Punjab, Pakistan
          </p>
          <p>
            Feel free to reach out for collaborations, projects, or just a friendly chat! 😊
          </p>
        </aside>
      </div>
    </main>
  )
}
