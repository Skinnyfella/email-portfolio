const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "Working with this email specialist transformed our customer retention. The automated sequences they built increased our repeat purchase rate by 45% and saved us countless hours of manual work.",
      author: "Sarah Chen",
      title: "Marketing Director",
      company: "TechFlow Solutions",
    },
    {
      quote:
        "The cold email campaign strategy was a game-changer for our B2B sales. We went from 2-3 qualified leads per month to 30+ leads, with a 15% conversion rate to paying customers. ROI was incredible.",
      author: "Michael Rodriguez",
      title: "Founder & CEO",
      company: "DataSync Pro",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Client Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Don't just take my word for it. Here's what clients say about the results we've achieved together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 shadow-sm">
              <div className="mb-6">
                <svg className="w-8 h-8 text-primary mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-card-foreground text-lg leading-relaxed italic">"{testimonial.quote}"</p>
              </div>
              <div className="border-t border-border pt-4">
                <div className="font-semibold text-card-foreground">{testimonial.author}</div>
                <div className="text-muted-foreground">{testimonial.title}</div>
                <div className="text-primary font-medium">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
