'use client'

import { useState } from 'react'

function About() {
  const [imageError, setImageError] = useState(false)

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 p-8">
              {!imageError ? (
                <img
                  src="/images/ayanfe-profile.jpg" // You can update this path to your actual image
                  alt="Ayanfe - Klaviyo Email Strategist"
                  className="w-full h-auto rounded-xl shadow-lg object-cover max-w-md mx-auto"
                  onError={() => setImageError(true)}
                />
              ) : (
                // Placeholder when image is not available
                <div className="w-full max-w-md mx-auto h-96 bg-gradient-to-br from-purple-200 to-blue-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-12 h-12 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-600 text-sm">Add your photo</p>
                  </div>
                </div>
              )}
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-200 rounded-full opacity-60"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-200 rounded-full opacity-40"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                About Me
              </h2>
              
              <div className="prose prose-lg text-gray-700 space-y-4">
                <p className="text-xl leading-relaxed">
                  <strong>I'm Ayanfe, a Klaviyo Email Strategist for ecommerce brands. I don't just 'send emails'; I build intentional, high-conversion email ecosystems that drive predictable revenue and sustainable customer growth.</strong>
                </p>
                
                <p className="text-lg leading-relaxed">
                  <strong>My expertise lies in translating your brand's unique voice into powerful, personalized customer journeys. Known for my meticulous attention to detail and ability to transform simple messages into revenue-generating touchpoints, I ensure your email strategy is a high-performing asset—never an afterthought.</strong>
                </p>
              </div>
              
              {/* Key highlights */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-purple-600 mb-2">Email</div>
                  <div className="text-sm text-gray-600">Strategist</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-600 mb-2">Revenue</div>
                  <div className="text-sm text-gray-600">Focused</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-green-600 mb-2">Growth</div>
                  <div className="text-sm text-gray-600">Driven</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About