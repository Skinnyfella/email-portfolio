const EmailDesignShowcase = () => {
  const emailDesigns = [
    {
      title: "E-commerce Welcome Series",
      description: "Multi-email onboarding sequence with brand storytelling and product education",
      category: "Welcome Series",
      metrics: [
        { value: "58%", label: "Open Rate" },
        { value: "24%", label: "Click Rate" },
        { value: "12%", label: "Conversion" },
      ],
      preview: "/ecommerce-welcome-email-design.jpg",
    },
    {
      title: "SaaS Product Update",
      description: "Feature announcement email with clear CTA and visual hierarchy",
      category: "Product Updates",
      metrics: [
        { value: "45%", label: "Open Rate" },
        { value: "18%", label: "Click Rate" },
        { value: "8%", label: "Conversion" },
      ],
      preview: "/saas-product-update-email.jpg",
    },
    {
      title: "Promotional Campaign",
      description: "Limited-time offer email with urgency tactics and mobile optimization",
      category: "Promotions",
      metrics: [
        { value: "52%", label: "Open Rate" },
        { value: "22%", label: "Click Rate" },
        { value: "14%", label: "Conversion" },
      ],
      preview: "/promotional-email-design.jpg",
    },
    {
      title: "Newsletter Template",
      description: "Content-rich newsletter with curated articles and community engagement",
      category: "Newsletters",
      metrics: [
        { value: "38%", label: "Open Rate" },
        { value: "15%", label: "Click Rate" },
        { value: "5%", label: "Conversion" },
      ],
      preview: "/newsletter-email-template.jpg",
    },
    {
      title: "Re-engagement Campaign",
      description: "Win-back email with personalization and exclusive offer incentive",
      category: "Re-engagement",
      metrics: [
        { value: "35%", label: "Open Rate" },
        { value: "14%", label: "Click Rate" },
        { value: "6%", label: "Conversion" },
      ],
      preview: "/reengagement-email-design.jpg",
    },
    {
      title: "Transactional Email",
      description: "Order confirmation with upsell opportunities and customer support info",
      category: "Transactional",
      metrics: [
        { value: "72%", label: "Open Rate" },
        { value: "28%", label: "Click Rate" },
        { value: "9%", label: "Conversion" },
      ],
      preview: "/transactional-order-email.jpg",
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
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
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
    </section>
  )
}

export default EmailDesignShowcase
