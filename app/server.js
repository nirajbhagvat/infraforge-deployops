
const http = require("http");

const PORT = process.env.PORT || 3000;

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#07111f">
<title>InfraForge DeployOps | Infrastructure. Deployment. Operations.</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 15% 0%,#12365a,transparent 38rem),radial-gradient(ellipse at 90% 25%,#28204f,transparent 34rem),#07111f;color:#edf5ff;font:16px/1.6 Inter,system-ui,"Segoe UI",sans-serif}
.wrap{width:min(1100px,calc(100% - 36px));margin:auto}
header{border-bottom:1px solid #ffffff16;padding:20px 0}
.nav{display:flex;justify-content:space-between;align-items:center;gap:15px}
.brand{font-weight:850;letter-spacing:-.04em;font-size:1.1rem}
.mark{display:inline-grid;place-items:center;width:34px;height:34px;margin-right:9px;border-radius:10px;background:linear-gradient(135deg,#53d5ee,#50adff);color:#061323}
.tag{font-size:.78rem;color:#a9bbd1;border:1px solid #29415e;border-radius:99px;padding:6px 12px}
.hero{text-align:center;padding:76px 0 48px}
.eyebrow{color:#53d5ee;font-size:.76rem;letter-spacing:.18em;font-weight:800;text-transform:uppercase}
h1{font-size:clamp(2.5rem,6vw,4.7rem);line-height:1.06;letter-spacing:-.06em;margin:14px auto;max-width:900px}
h1 span{background:linear-gradient(90deg,#fff,#62baff,#a393ff);background-clip:text;color:transparent}
.lead{max-width:720px;margin:0 auto;color:#b9c9dc;font-size:1.12rem}
.actions{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin:27px 0}
.btn{display:inline-block;text-decoration:none;border:1px solid #29415e;border-radius:11px;padding:10px 16px;background:#10243c;font-weight:750;color:#edf5ff}
.primary{background:linear-gradient(110deg,#53d5ee,#50adff);color:#061323;border:0}
.status{display:inline-flex;gap:9px;align-items:center;border:1px solid #42d99a55;background:#16865a20;color:#b9f7dc;border-radius:99px;padding:7px 13px;font-size:.9rem}
.dot{width:8px;height:8px;background:#42d99a;border-radius:50%;box-shadow:0 0 12px #42d99a}
.chips{display:flex;justify-content:center;flex-wrap:wrap;gap:9px;margin-top:26px}
.chip{border:1px solid #29415e;background:#101e32aa;border-radius:9px;padding:7px 12px;color:#cbd9e9;font-size:.87rem}
section{padding:24px 0}
.heading{font-size:1.4rem;letter-spacing:-.03em;margin:0 0 16px}
.flow{display:flex;align-items:center;gap:8px}
.step{flex:1;text-align:center;min-width:0;padding:14px 8px;background:#101e32;border:1px solid #29415e;border-radius:12px}
.step b{display:block;font-size:.86rem}
.step small{color:#a9bbd1;font-size:.75rem}
.arrow{color:#50adff}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.card{padding:20px;border:1px solid #29415e;background:#101e32d9;border-radius:15px}
.card h3{margin:0 0 7px;font-size:1rem}
.card p{margin:0;color:#a9bbd1;font-size:.92rem}
.symbol{color:#53d5ee;font-size:1.35rem;margin-bottom:8px}
.cols{display:grid;grid-template-columns:1.1fr .9fr;gap:14px}
.list{padding-left:20px;color:#c5d3e4}
.list li{margin:7px 0}
.endpoint{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #ffffff16;color:#a9bbd1}
code{color:#8fe5f6;background:#081727;border:1px solid #ffffff16;border-radius:5px;padding:2px 6px}
footer{text-align:center;color:#8297b1;border-top:1px solid #ffffff16;padding:25px 0 35px;margin-top:32px;font-size:.85rem}
@media(max-width:760px){.hero{padding:52px 0 30px}.grid,.cols{grid-template-columns:1fr}.flow{flex-direction:column}.step{width:100%}.arrow{transform:rotate(90deg)}.tag{display:none}}
</style>
</head>
<body>
<header><div class="wrap nav">
<div class="brand"><span class="mark">IF</span>InfraForge <span style="color:#57baff">DeployOps</span></div>
<div class="tag">HANDS-ON DEVOPS PROJECT · ROCKY LINUX 9</div>
</div></header>

<main class="wrap">
<section class="hero">
<div class="eyebrow">Build · Deploy · Monitor · Improve</div>
<h1>Infrastructure, delivered with <span>confidence.</span></h1>
<p class="lead">A practical containerized application delivery project bringing together Docker, GitHub Actions, GitHub Container Registry, and Rocky Linux 9.</p>
<div class="actions">
<a class="btn primary" href="https://github.com/nirajbhagvat/infraforge-deployops" target="_blank" rel="noopener">Explore source on GitHub ↗</a>
<a class="btn" href="/health">View health endpoint</a>
</div>
<div class="status"><span class="dot"></span> Application is running successfully</div>
<div class="chips">
<span class="chip">Rocky Linux 9</span>
<span class="chip">Docker</span>
<span class="chip">Node.js 22</span>
<span class="chip">GitHub Actions</span>
<span class="chip">GHCR</span>
</div>
</section>

<section>
<h2 class="heading">Delivery workflow</h2>
<div class="flow">
<div class="step"><b>01 · Developer</b><small>Git push</small></div>
<span class="arrow">→</span>
<div class="step"><b>02 · GitHub</b><small>Source repository</small></div>
<span class="arrow">→</span>
<div class="step"><b>03 · Actions</b><small>Build & publish</small></div>
<span class="arrow">→</span>
<div class="step"><b>04 · GHCR</b><small>Versioned images</small></div>
<span class="arrow">→</span>
<div class="step"><b>05 · Rocky Linux</b><small>Docker Compose</small></div>
<span class="arrow">→</span>
<div class="step"><b>06 · Application</b><small>Run & health-check</small></div>
</div>
</section>

<section>
<h2 class="heading">What this project demonstrates</h2>
<div class="grid">
<article class="card"><div class="symbol">▣</div><h3>Containerized application</h3><p>A lightweight Node.js service packaged into a Docker image and run as a non-root user.</p></article>
<article class="card"><div class="symbol">⇄</div><h3>CI/CD image publishing</h3><p>GitHub Actions builds and publishes the image to GHCR with a latest tag and a commit-SHA tag.</p></article>
<article class="card"><div class="symbol">♥</div><h3>Health monitoring</h3><p>Docker Compose checks the application's /health endpoint and reports container health.</p></article>
</div>
</section>

<section class="cols">
<article class="card">
<h2 class="heading">Version-aware deployment</h2>
<p style="color:#a9bbd1">The production Compose configuration pins a specific image tag. A previously published image can be selected for a manual rollback.</p>
<ul class="list">
<li>Repeatable image build and publishing workflow</li>
<li>Commit-SHA tags for version identification</li>
<li>Separate local-build and production Compose files</li>
<li>Manual rollback using a known-good image tag</li>
</ul>
</article>
<article class="card">
<h2 class="heading">Application endpoints</h2>
<div class="endpoint"><span>Homepage</span><code>GET /</code></div>
<div class="endpoint"><span>Health status</span><code>GET /health</code></div>
<div class="endpoint"><span>Application port</span><code>3000</code></div>
<p style="color:#a9bbd1;margin-top:13px">The health endpoint returns JSON for container monitoring.</p>
</article>
</section>
</main>

<footer>
InfraForge DeployOps · Infrastructure. Deployment. Operations.<br>
Built as a hands-on DevOps engineering project by InfraForge.
</footer>
</body>
</html>`;

const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname;

    if (pathname === "/health") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({
            status: "healthy",
            application: "InfraForge DeployOps"
        }));
    }

    if (pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(page);
    }

    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`InfraForge DeployOps listening on port ${PORT}`);
});

