const user = "malikafarah";

// shortcut: reads GitHub's public calendar HTML, switch to the GraphQL API (needs a token) if the markup changes.
async function getContributions() {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    const html = await res.text();
    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
    const days = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g)]
      .map(([, date, level]) => ({ date, level }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!res.ok || !total || days.length < 350) throw new Error("Unexpected GitHub calendar response");
    return { total, days };
  } catch (error) {
    // A failed daily refresh keeps the last good page. A failed build just leaves the section out.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("GitHub graph skipped:", error);
    return null;
  }
}

export default async function GithubGraph() {
  const data = await getContributions();
  if (!data) return null;
  return (
    <section id="github">
      <div className="wrap">
        <div className="tag">~/github</div>
        <h2>GitHub <span className="serif">activity</span></h2>
        <div className="win graph">
          <div className="bar">
            <span>contributions.exe</span>
            <span className="ctl" aria-hidden="true"><i /><i /></span>
          </div>
          <div className="body">
            <div className="heat" role="img" aria-label={`GitHub activity graph: ${data.total} contributions in the last year`}>
              {data.days.map(({ date, level }) => <i key={date} className={`l${level}`} />)}
            </div>
            <div className="heat-foot">
              <span>{data.total} contributions in the last year</span>
              <span className="legend" aria-hidden="true">
                less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> more
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
