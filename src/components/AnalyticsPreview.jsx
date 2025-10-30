const AnalyticsPreview = () => {
  const chartData = [
    { month: "Jan", opens: 32, clicks: 12, conversions: 4 },
    { month: "Feb", opens: 38, clicks: 15, conversions: 6 },
    { month: "Mar", opens: 42, clicks: 18, conversions: 8 },
    { month: "Apr", opens: 45, clicks: 22, conversions: 10 },
    { month: "May", opens: 48, clicks: 25, conversions: 12 },
    { month: "Jun", opens: 52, clicks: 28, conversions: 15 },
  ]

  const maxValue = Math.max(...chartData.map((d) => Math.max(d.opens, d.clicks, d.conversions)))

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Performance Analytics</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Data-driven results you can track. Here's a sample of campaign performance metrics over 6 months.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 max-w-4xl mx-auto">
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-card-foreground mb-2">Campaign Performance Trends</h3>
            <p className="text-muted-foreground">Open rates, click rates, and conversion rates (%) over time</p>
          </div>

          <div className="relative h-64 mb-8">
            <div className="absolute inset-0 flex items-end justify-between px-4">
              {chartData.map((data, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="relative w-full max-w-16 flex justify-center space-x-1">
                    <div
                      className="bg-chart-1 rounded-t w-3"
                      style={{ height: `${(data.opens / maxValue) * 200}px` }}
                      title={`Opens: ${data.opens}%`}
                    ></div>
                    <div
                      className="bg-chart-2 rounded-t w-3"
                      style={{ height: `${(data.clicks / maxValue) * 200}px` }}
                      title={`Clicks: ${data.clicks}%`}
                    ></div>
                    <div
                      className="bg-chart-3 rounded-t w-3"
                      style={{ height: `${(data.conversions / maxValue) * 200}px` }}
                      title={`Conversions: ${data.conversions}%`}
                    ></div>
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{data.month}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-chart-1 rounded"></div>
              <span className="text-sm text-muted-foreground">Open Rate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-chart-2 rounded"></div>
              <span className="text-sm text-muted-foreground">Click Rate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-chart-3 rounded"></div>
              <span className="text-sm text-muted-foreground">Conversion Rate</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">52%</div>
              <div className="text-muted-foreground">Current Open Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">28%</div>
              <div className="text-muted-foreground">Current Click Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">15%</div>
              <div className="text-muted-foreground">Current Conversion Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AnalyticsPreview
