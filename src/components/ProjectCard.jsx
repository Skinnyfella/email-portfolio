const ProjectCard = ({ title, problem, solution, results, subjectLines, metrics }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-xl font-semibold text-card-foreground mb-4">{title}</h3>

      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-destructive mb-2">Problem</h4>
          <p className="text-muted-foreground text-sm">{problem}</p>
        </div>

        <div>
          <h4 className="font-medium text-primary mb-2">Solution</h4>
          <p className="text-muted-foreground text-sm">{solution}</p>
        </div>

        <div>
          <h4 className="font-medium text-secondary mb-2">Results</h4>
          <p className="text-muted-foreground text-sm">{results}</p>
        </div>

        {subjectLines && (
          <div>
            <h4 className="font-medium text-card-foreground mb-2">Sample Subject Lines</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              {subjectLines.map((line, index) => (
                <li key={index} className="italic">
                  "{line}"
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-lg font-bold text-primary">{metric.value}</div>
              <div className="text-xs text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
