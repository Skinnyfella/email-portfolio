const SkillsAndTools = () => {
  const skillCategories = [
    {
      title: "Email Platforms",
      skills: ["MailerLite", "Mailchimp", "ConvertKit", "ActiveCampaign", "Klaviyo", "SendGrid"],
    },
    {
      title: "Technical Skills",
      skills: ["SMTP Configuration", "API Integration", "PostgreSQL", "Python Scraping", "HTML/CSS", "JavaScript"],
    },
    {
      title: "Automation Tools",
      skills: ["Zapier", "Make (Integromat)", "Webhooks", "Drip Campaigns", "Behavioral Triggers", "Segmentation"],
    },
    {
      title: "Analytics & Testing",
      skills: [
        "A/B Testing",
        "Google Analytics",
        "UTM Tracking",
        "Deliverability",
        "List Hygiene",
        "Performance Metrics",
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Skills & Tools</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive expertise across email marketing platforms, automation tools, and technical integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-center text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card border border-border rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-card-foreground mb-4">Specialized Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">1+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">Platforms Mastered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Integrations Built</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsAndTools
