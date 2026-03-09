"use client"

import { useState } from "react"
import Doodles from "../components/Doodles"
import BannerGraphics from "../components/BannerGraphics"
export default function GeneratePage() {

  const [role, setRole] = useState("")
  const [description, setDescription] = useState("")

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-pink-50 flex justify-center px-6 py-16">

      <div className="w-full max-w-4xl space-y-8">

        {/* TITLE */}
        <div>
          <h1 className="text-4xl font-bold text-green-700">
            LinkedIn Banner Generator
          </h1>
        </div>

        {/* ROLE INPUT */}
        <div className="space-y-2">
          <label className="text-gray-600 text-sm">
            Your Role
          </label>

          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="AI Engineer, Data Analyst..."
            className="w-full p-3 rounded-lg border border-gray-200"
          />
        </div>

        {/* DESCRIPTION */}
        <div className="space-y-2">
          <label className="text-gray-600 text-sm">
            Describe your banner
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: clean minimal AI themed banner"
            rows={4}
            className="w-full p-3 rounded-lg border border-gray-200"
          />
        </div>

        {/* GENERATE BUTTON */}
        <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Generate
        </button>

        {/* PREVIEW SECTION */}
        <div className="space-y-3">

          <h2 className="text-lg font-semibold text-gray-700">
            Preview
          </h2>

          <div className="relative w-full aspect-[4/1] rounded-xl overflow-hidden shadow-md border border-gray-200 flex items-center px-12 bg-gradient-to-r from-green-100 via-white to-pink-100">

            <Doodles />

            <div className="space-y-2 text-left max-w-sm">
              <h2 className="text-3xl font-bold text-green-700">
                {role || "Your Name"}
              </h2>

              <p className="text-gray-700 text-sm">
                {description || "AI Engineer | Data Scientist"}
              </p>
            </div>

          </div>

        </div>

      </div>

    </main>
  )
}
