import ProjectCard from "./ProjectCard"

const Projects = () => {
  const projects = [
    {
      title: "Abandoned Cart Recovery Flow",
      problem:
        "E-commerce client losing 70% of potential sales due to cart abandonment with no recovery system in place.",
      solution:
        "Implemented 3-email automated sequence with personalized product reminders, urgency tactics, and incentive progression.",
      results: "Recovered 35% of abandoned carts, generating additional $180K in revenue over 6 months.",
      subjectLines: [
        "You left something behind...",
        "Still thinking about your cart?",
        "Last chance: 15% off your order",
      ],
      metrics: [
        { value: "35%", label: "Recovery Rate" },
        { value: "$180K", label: "Revenue Added" },
        { value: "42%", label: "Open Rate" },
        { value: "18%", label: "Click Rate" },
      ],
    },
    {
      title: "Cold Email Campaign",
      problem: "B2B SaaS startup struggling to generate qualified leads through traditional outbound methods.",
      solution:
        "Developed targeted cold email sequences with personalized research, value-first approach, and strategic follow-ups.",
      results: "Generated 120 qualified leads and 25 demos booked in first month, 15% conversion to paid customers.",
      subjectLines: [
        "Quick question about [Company]'s growth",
        "Noticed your recent [Industry] expansion",
        "5-minute favor?",
      ],
      metrics: [
        { value: "120", label: "Qualified Leads" },
        { value: "25", label: "Demos Booked" },
        { value: "38%", label: "Open Rate" },
        { value: "15%", label: "Conversion Rate" },
      ],
    },
    {
      title: "Win-back Sequence",
      problem: "Subscription service experiencing high churn with no system to re-engage inactive customers.",
      solution:
        "Created 5-email win-back campaign with surveys, exclusive offers, and product education to reactivate dormant users.",
      results: "Reactivated 28% of inactive subscribers, preventing $95K in lost annual recurring revenue.",
      subjectLines: [
        "We miss you (and we think you miss us too)",
        "What went wrong? Help us improve",
        "One last try: 50% off to come back",
      ],
      metrics: [
        { value: "28%", label: "Reactivation Rate" },
        { value: "$95K", label: "Revenue Saved" },
        { value: "51%", label: "Open Rate" },
        { value: "22%", label: "Click Rate" },
      ],
    },
  ]

  return (
    <section id="projects" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Case Studies & Results</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Real campaigns, real results. See how strategic email marketing drives measurable business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
