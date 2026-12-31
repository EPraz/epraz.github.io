// The demo servers sleep when nobody uses them and can need up to a minute to
// start. Calling them as soon as the portfolio opens gives them a head start
// while the visitor reads, so "Explore demo" is more likely to be ready.
const demoHealthUrls = [
  "https://keelwatch-api.onrender.com/api/v1/health/live",
  "https://project-management-api-5xe1.onrender.com/health",
  "https://bruma-cafe-api.onrender.com/health",
];

export const wakeDemoServers = () => {
  for (const url of demoHealthUrls) {
    // The answer is never read, and a failed call must not affect the page.
    void fetch(url, {
      mode: "no-cors",
      credentials: "omit",
      cache: "no-store",
      priority: "low",
    }).catch(() => undefined);
  }
};
