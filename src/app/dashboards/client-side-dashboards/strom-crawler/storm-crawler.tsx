import "./storm-crawler.css";

const scoreCards = [
  {
    title: "Performance",
    score: 36,
    color: "#ff4d4f",
  },
  {
    title: "Accessibility",
    score: 97,
    color: "#52c41a",
  },
  {
    title: "Best Practices",
    score: 82,
    color: "#faad14",
  },
  {
    title: "SEO",
    score: 100,
    color: "#52c41a",
  },
];

export default function UIStormDashboard() {
  return (
    <div className="uistorm-container">

      <div className="top-grid">
        {scoreCards.map((item) => (
          <div className="score-card" key={item.title}>
            <div
              className="circle-score"
              style={{
                background: `conic-gradient(${item.color} ${item.score}%, #20293f 0%)`,
              }}
            >
              <span>{item.score}%</span>
            </div>

            <div>
              <h3>{item.title}</h3>
              <p>Overall Score</p>
            </div>
          </div>
        ))}

        <div className="summary-card">
          <h3>Crawl Summary</h3>

          <div className="summary-item">
            <span>Total URLs</span>
            <strong>79</strong>
          </div>

          <div className="summary-item">
            <span>Crawled Pages</span>
            <strong>79</strong>
          </div>

          <div className="summary-item">
            <span>Issues Found</span>
            <strong>12</strong>
          </div>

          <div className="summary-item">
            <span>Warnings</span>
            <strong>34</strong>
          </div>
        </div>
      </div>

      <div className="middle-grid">

        <div className="table-card">
          <div className="card-header">
            <h2>Crawled URLs</h2>

            <input
              placeholder="Search URL..."
              className="search-input"
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Status</th>
                <th>Response Time</th>
                <th>Size</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>https://apple.com/mac</td>
                <td>
                  <span className="success-tag">200 OK</span>
                </td>
                <td>1.2 s</td>
                <td>150 KB</td>
              </tr>

              <tr>
                <td>https://apple.com/ipad</td>
                <td>
                  <span className="success-tag">200 OK</span>
                </td>
                <td>1.1 s</td>
                <td>122 KB</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="metrics-panel">

          <div className="metric-card">
            <h4>FCP</h4>
            <span>4.19s</span>
          </div>

          <div className="metric-card">
            <h4>LCP</h4>
            <span>7.88s</span>
          </div>

          <div className="metric-card">
            <h4>CLS</h4>
            <span>0.68</span>
          </div>

          <div className="metric-card">
            <h4>TBT</h4>
            <span>273ms</span>
          </div>

          <div className="metric-card">
            <h4>SI</h4>
            <span>4.84s</span>
          </div>

        </div>
      </div>

      <div className="bottom-grid">

        <div className="chart-card">
          <h2>Crawl Trends</h2>

          <div className="chart-placeholder">
            Chart Integration Area
          </div>
        </div>

        <div className="issue-card">
          <h2>Issues Distribution</h2>

          <div className="issue-circle">
            <span>46</span>
          </div>

          <div className="issue-list">
            <p>Errors : 12</p>
            <p>Warnings : 34</p>
            <p>Passed : 79</p>
          </div>
        </div>

      </div>

    </div>
  );
}