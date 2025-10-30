'use client'

import { useState } from 'react'

const EmailDesignShowcase = () => {
  const [selectedDesign, setSelectedDesign] = useState(null)

  const emailDesigns = [
    {
      title: "Welcome Email Redesign for Revibed Drinks",
      description: "Multi-email onboarding sequence with brand storytelling and product education",
      metrics: [
        { value: "58%", label: "Open Rate" },
        { value: "24%", label: "Click Rate" },
        { value: "12%", label: "Conversion" },
      ],
      preview: "/ecommerce-welcome-email-design.jpg",
    },
    {
      title: "Campaign Email for Pooch & Mutt",
      description: "Strategic campaign email designed to drive engagement and sales for pet nutrition brand",
      metrics: [
        { value: "45%", label: "Open Rate" },
        { value: "18%", label: "Click Rate" },
        { value: "8%", label: "Conversion" },
      ],
      preview: "/saas-product-update-email.jpg",
    },
    {
      title: "Product Campaign Email for Farmed Beauty",
      description: "Product-focused campaign email showcasing new skincare line with compelling visuals and clear CTAs",
      metrics: [
        { value: "52%", label: "Open Rate" },
        { value: "22%", label: "Click Rate" },
        { value: "14%", label: "Conversion" },
      ],
      preview: "/promotional-email-design.jpg",
    },
    {
      title: "Welcome Email Design for Sync Beauty",
      description: "Beautifully crafted welcome email introducing new subscribers to the brand's beauty philosophy",
      metrics: [
        { value: "38%", label: "Open Rate" },
        { value: "15%", label: "Click Rate" },
        { value: "5%", label: "Conversion" },
      ],
      preview: "/newsletter-email-template.jpg",
    },
  ]

  return (
    <section id="email-designs" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Email Design Portfolio</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Beautiful, conversion-optimized email designs that engage subscribers and drive results. Each design is
            tested, refined, and proven to perform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {emailDesigns.map((design, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer"
              onClick={() => setSelectedDesign(design)}
            >
              {/* Email Preview Image */}
              <div className="relative overflow-hidden bg-muted h-48">
                <img
                  src={design.preview || "/placeholder.svg"}
                  alt={design.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {design.category}
                </div>
                {/* Click indicator */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-white/90 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold text-gray-900">Click to view full design</span>
                  </div>
                </div>
              </div>

              {/* Design Details */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-2">{design.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{design.description}</p>

                {/* Performance Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                  {design.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="text-sm font-bold text-primary">{metric.value}</div>
                      <div className="text-xs text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-card-foreground mb-4">Need Custom Email Designs?</h3>
            <p className="text-muted-foreground mb-6">
              I create responsive, conversion-optimized email templates tailored to your brand and audience. Let's
              design emails that convert.
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Request Custom Design
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Full Design View */}
      {selectedDesign && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedDesign(null)}
        >
          <div 
            className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedDesign.title}</h3>
                <p className="text-gray-600">{selectedDesign.description}</p>
                <span className="inline-block mt-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {selectedDesign.category}
                </span>
              </div>
              <button 
                onClick={() => setSelectedDesign(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6">
              <div className="mb-6">
                <img
                  src={selectedDesign.preview || "/placeholder.svg"}
                  alt={selectedDesign.title}
                  className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
                />
              </div>
              
              {/* Performance Metrics */}
              <div className="grid grid-cols-3 gap-6 mb-6">
                {selectedDesign.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} className="text-center bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-primary">{metric.value}</div>
                    <div className="text-sm text-gray-600">{metric.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <button 
                  onClick={() => setSelectedDesign(null)}
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default EmailDesignShowcase
