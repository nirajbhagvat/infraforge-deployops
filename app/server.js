const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    if (req.url === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            status: "healthy",
            application: "InfraForge DeployOps"
        }));
    }

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });

        return res.end(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>InfraForge DeployOps</title>
                <style>
                    body {
                        margin: 0;
                        min-height: 100vh;
                        display: grid;
                        place-items: center;
                        background: #0b1120;
                        color: #e5e7eb;
                        font-family: Arial, sans-serif;
                    }
                    main {
                        max-width: 650px;
                        padding: 40px;
                        text-align: center;
                    }
                    h1 { color: #60a5fa; }
                    p { line-height: 1.7; color: #cbd5e1; }
                    .status {
                        display: inline-block;
                        padding: 8px 14px;
                        border-radius: 20px;
                        background: #123c30;
                        color: #86efac;
                    }
                </style>
            </head>
            <body>
                <main>
                    <h1>InfraForge DeployOps - Version 2</h1>
                    <p>Infrastructure. Deployment. Operations.</p>
                    <p>
                        This application is running inside a Docker
                        container on Rocky Linux 9.
                    </p>
                    <span class="status">Application running successfully</span>
                </main>
            </body>
            </html>
        `);
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`InfraForge application listening on port ${PORT}`);
});
