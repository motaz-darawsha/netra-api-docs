export const pages = {
  en: {
    home: {
      title: "Netra API — read-only REST for Paper and Velocity",
      description:
        "Status, online players and registered backends from your Minecraft servers, as read-only JSON. One bearer token, bounded responses, and a freshness field on every payload.",
      eyebrow: "Read-only REST API · Paper + Velocity",
      titleLines: ["Your network,", "as JSON."],
      lead:
        "Status, online players and registered backends from your Minecraft servers. One bearer token, bounded responses, and a freshness field on every payload.",
      facts: [
        { n: "8", l: "routes" },
        { n: "2", l: "editions" },
        { n: "0", l: "write operations" },
        { n: "30/s", l: "rate limit" },
      ],
      caption: "GET /api/v1/status · 284 ms old · FRESH",
      editions: {
        eyebrow: "Two editions",
        title: "Two editions, one contract.",
        lead:
          "Paper answers for one server. Velocity answers for the proxy and every backend it knows. The response envelope is identical, so clients can switch edition without changing their parser.",
        paper: {
          name: "Paper",
          port: "127.0.0.1:8765",
          text:
            "For a standalone Paper server. Status, server metadata and the online-player list come from one immutable snapshot refreshed every two seconds.",
          routes: ["/status", "/server", "/players", "/players/{uuid}"],
          meta: [
            ["Routes", "4"],
            ["Snapshot", "2 s"],
            ["Identity", "UUID + username"],
            ["Write routes", "0"],
          ],
          link: "Open the Paper routes",
        },
        velocity: {
          name: "Velocity",
          port: "127.0.0.1:8766",
          text:
            "For a Velocity proxy. Adds registered backends, per-backend player lists and cached ping health. No Paper plugin is required on the backends.",
          routes: [
            "/status",
            "/players",
            "/players/{uuid}",
            "/servers",
            "/servers/{name}",
            "/servers/{name}/players",
            "/servers/{name}/health",
          ],
          meta: [
            ["Routes", "7"],
            ["Snapshot", "2 s"],
            ["Ping cadence", "10 s"],
            ["Write routes", "0"],
          ],
          link: "Open the Velocity routes",
        },
      },
      preview: {
        eyebrow: "Request → response",
        title: "See the shape of a response.",
        lead:
          "Every successful response carries the same meta block and a route-specific data object. Switch routes to see the request and the exact payload.",
        tabs: [
          { id: "status", label: "Status", path: "/api/v1/status" },
          { id: "players", label: "Players", path: "/api/v1/players?limit=2" },
          { id: "health", label: "Backend health", path: "/api/v1/servers/lobby/health" },
        ],
        note: "Samples use fictional names and fixed timestamps. Numbers describe a snapshot, not the instant of reading.",
      },
      promise: {
        eyebrow: "The envelope",
        title: "What every response promises.",
        lead:
          "Freshness is part of the contract, not an afterthought. Every payload tells you when the platform was observed, when the response was generated, and how old the data is.",
        cells: [
          { n: "observedAt", l: "UTC time of the platform snapshot." },
          { n: "generatedAt", l: "UTC time the response was built." },
          { n: "dataAgeMs", l: "Age of the snapshot in milliseconds." },
          { n: "FRESH", l: "Under 5 seconds. Older is STALE." },
        ],
        note:
          "The plugin refreshes snapshots every two seconds by default. A freshness value of STALE means the snapshot is older than five seconds, not that the HTTP request failed.",
      },
      readonly: {
        eyebrow: "The security model",
        title: "Read-only is the feature.",
        lead:
          "There is no remote administration surface to disable, because none was built. The API exposes presence, not control.",
        cards: [
          {
            title: "No write routes",
            text:
              "Every route is GET. There is no command, chat, inventory, world or permission surface to secure, and no request body is accepted.",
            icon: "lock",
          },
          {
            title: "Minimal identity",
            text:
              "Players expose a UUID and username only. Backend addresses and player IPs never leave the server. Velocity adds the current backend name.",
            icon: "eye",
          },
          {
            title: "Bounded by default",
            text:
              "Pages cap at 100 items, rate at 30 requests per second with a burst of 60, and connections at 128. Request targets and headers are bounded too.",
            icon: "gauge",
          },
        ],
      },
      start: {
        eyebrow: "Quick start",
        title: "Start in three steps.",
        lead:
          "Install the artifact for your platform, read the generated key, and send one authenticated request. The listener stays on loopback until you put a TLS proxy in front of it.",
        steps: [
          {
            n: "01",
            title: "Install the edition",
            text: "Drop the Paper or Velocity jar into plugins/ and start the server once.",
          },
          {
            n: "02",
            title: "Read the key",
            text: "The plugin generates a 256-bit key at plugins/Netra/api-key.txt or plugins/netra/api-key.txt.",
          },
          {
            n: "03",
            title: "Send a request",
            text: "Pass the key as a bearer token. Start with /api/v1/status, then page through /api/v1/players.",
          },
        ],
        codeLabel: "First request",
        code:
          'export NETRA_URL="http://127.0.0.1:8765"\nexport NETRA_KEY="$(cat plugins/Netra/api-key.txt)"\n\ncurl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "$NETRA_URL/api/v1/status" | jq',
      },
      banner: {
        title: "Read the contract before you build.",
        text:
          "The guide covers installation, keys, the listener and the release limits. The reference covers every route, parameter, field and failure.",
        primary: "Read the guide",
        secondary: "Open API reference",
      },
    },

    guide: {
      title: "Guide — install, authenticate, request",
      description:
        "Install Netra on Paper or Velocity, read the generated API key, keep the listener on loopback, and understand the response envelope and failure modes.",
      eyebrow: "Guide",
      titleText: "Install Netra, then read one key.",
      lead:
        "Two artifacts, two ports, one authentication model. The API is read-only from the first request, and the listener stays on loopback until you put a TLS proxy in front of it.",
      side: [
        ["Artifacts", "3"],
        ["Default ports", "8765 / 8766"],
        ["Auth", "Bearer"],
        ["Methods", "GET"],
      ],
      sections: [
        {
          id: "requirements",
          nav: "What you need",
          title: "What you need",
          blocks: [
            {
              t: "p",
              html:
                "Netra ships separate artifacts for Paper and Velocity. Install only the one that matches the platform you run. Mixing them is not supported, and Folia or Purpur compatibility is not claimed.",
            },
            {
              t: "table",
              head: ["Artifact", "Platform", "Java", "Runtime evidence"],
              rows: [
                ["<code>Netra-Paper-1.21.11.jar</code>", "Paper 1.21.x", "21", "Paper 1.21.11 build 132"],
                ["<code>Netra-Paper-26.x.jar</code>", "Paper 26.x", "25", "Paper 26.1.2 build 74; 26.3 build 272"],
                ["<code>Netra-Velocity.jar</code>", "Velocity 4.x", "25", "Velocity 4.3.1 build 45"],
              ],
            },
            {
              t: "callout",
              tone: "orange",
              title: "Limited preview",
              html:
                "Netra 1.0.0 is not production-ready. The release gate is <strong>NOT READY</strong>. Read <a href=\"#release\">the release status</a> before you expose the API to anything beyond a test client.",
            },
          ],
        },
        {
          id: "install",
          nav: "Install",
          title: "Install the artifact",
          blocks: [
            {
              t: "p",
              html:
                "Place the jar in the platform's <code>plugins/</code> directory and start the server or proxy once. The plugin creates its data directory, writes a default configuration, starts the listener, and generates an API key on first successful startup.",
            },
            {
              t: "platforms",
              paper: [
                {
                  t: "ol",
                  items: [
                    "Download <code>Netra-Paper-1.21.11.jar</code> for Java 21, or <code>Netra-Paper-26.x.jar</code> for Java 25.",
                    "Put the jar in <code>plugins/</code> and start Paper.",
                    "Open <code>plugins/Netra/config.yml</code>. The default listener is <code>127.0.0.1:8765</code>.",
                    "Read <code>plugins/Netra/api-key.txt</code>. This is the only credential the API accepts.",
                  ],
                },
                {
                  t: "code",
                  label: "plugins/Netra/config.yml",
                  code:
                    'http:\n  bind-address: "127.0.0.1"\n  port: 8765\n  snapshot-interval-seconds: 2',
                },
              ],
              velocity: [
                {
                  t: "ol",
                  items: [
                    "Download <code>Netra-Velocity.jar</code> for Java 25 and put it in the proxy's <code>plugins/</code> directory.",
                    "Start Velocity once. The plugin registers as <code>netra</code> and creates <code>plugins/netra/</code>.",
                    "Open <code>plugins/netra/config.yml</code>. The default listener is <code>127.0.0.1:8766</code>.",
                    "Read <code>plugins/netra/api-key.txt</code>. Do not install the Paper edition on backends; Velocity discovers them from its own registry.",
                  ],
                },
                {
                  t: "code",
                  label: "plugins/netra/config.yml",
                  code:
                    'http:\n  bind-address: "127.0.0.1"\n  port: 8766\n  snapshot-interval-seconds: 2\n  backend-ping-interval-seconds: 10',
                },
              ],
            },
            {
              t: "callout",
              tone: "cream",
              title: "The configuration is read once at startup",
              html:
                "Change a value, then restart the server or proxy. Invalid values abort startup instead of falling back silently. The configuration file is capped at 16 KB.",
            },
          ],
        },
        {
          id: "authentication",
          nav: "Authentication",
          title: "Authenticate with one bearer key",
          blocks: [
            {
              t: "p",
              html:
                "Every <code>/api/v1/**</code> request needs the header <code>Authorization: Bearer &lt;API_KEY&gt;</code>. The key is an opaque 256-bit random token generated locally. It is not a Minecraft account, a Velocity forwarding secret, or a JWT.",
            },
            {
              t: "code",
              label: "Required header",
              code: "Authorization: Bearer $NETRA_KEY",
            },
            {
              t: "ul",
              items: [
                "Paper stores the key at <code>plugins/Netra/api-key.txt</code>. Velocity stores it at <code>plugins/netra/api-key.txt</code>.",
                "On POSIX filesystems the file is restricted to owner read and write where supported. Read it locally and pass it through a secret manager.",
                "Never put the key in a query string, a URL, an issue, a screenshot or a log. The API does not accept it there.",
                "To rotate: stop the server or proxy, replace or remove <code>api-key.txt</code>, restart, then read the new key. The previous key is rejected.",
              ],
            },
            {
              t: "callout",
              tone: "orange",
              title: "Bearer authenticates, TLS encrypts",
              html:
                "The token proves who is calling. It does not encrypt traffic. Keep the listener on loopback, or terminate HTTPS in an operator-managed reverse proxy and firewall the plugin port to trusted interfaces.",
            },
          ],
        },
        {
          id: "first-request",
          nav: "First request",
          title: "Send your first request",
          blocks: [
            {
              t: "p",
              html:
                "Read the key into an environment variable so it never appears in shell history as a literal. The health probes are unauthenticated, so start there if you only want to confirm the listener is alive.",
            },
            {
              t: "code",
              label: "Health probes",
              code:
                'curl --silent http://127.0.0.1:8765/health/live\n# {"status":"ok"}\n\ncurl --silent http://127.0.0.1:8765/health/ready\n# {"status":"ready"}',
            },
            {
              t: "code",
              label: "Authenticated status request",
              code:
                'export NETRA_URL="http://127.0.0.1:8765"\nexport NETRA_KEY="$(cat plugins/Netra/api-key.txt)"\n\ncurl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "$NETRA_URL/api/v1/status" | jq',
            },
            {
              t: "code",
              label: "Response",
              code:
                '{\n  "meta": {\n    "apiVersion": "v1",\n    "observedAt": "2026-12-04T19:42:06.118Z",\n    "generatedAt": "2026-12-04T19:42:06.402Z",\n    "dataAgeMs": 284,\n    "freshness": "FRESH"\n  },\n  "data": {\n    "edition": "PAPER",\n    "serverName": "survival",\n    "onlinePlayers": 12,\n    "maxPlayers": 100\n  }\n}',
            },
            {
              t: "ul",
              items: [
                "Use <code>jq</code> only for reading; the API always returns compact JSON with <code>Content-Type: application/json; charset=utf-8</code>.",
                "Every response carries <code>Cache-Control: no-store</code>. Cache deliberately on the client if you need to.",
                "On Velocity, use port <code>8766</code> and the same header. Start with <code>/api/v1/status</code>, then try <code>/api/v1/servers</code>.",
              ],
            },
          ],
        },
        {
          id: "listener",
          nav: "The listener",
          title: "Operate the listener",
          blocks: [
            {
              t: "p",
              html:
                "The default bind address is <code>127.0.0.1</code>. That is intentional: the API is designed to sit behind a local reverse proxy, a private network or a firewall, not directly on the public internet.",
            },
            {
              t: "table",
              head: ["Setting", "Paper", "Velocity"],
              rows: [
                ["<code>bind-address</code>", "<code>127.0.0.1</code>", "<code>127.0.0.1</code>"],
                ["<code>port</code>", "<code>8765</code>", "<code>8766</code>"],
                ["<code>snapshot-interval-seconds</code>", "1–300, default 2", "1–300, default 2"],
                ["<code>backend-ping-interval-seconds</code>", "—", "2–3600, default 10"],
                ["CORS", "Disabled", "Disabled"],
                ["Request bodies", "Rejected with 413", "Rejected with 413"],
              ],
            },
            {
              t: "ul",
              items: [
                "Terminate HTTPS outside the plugin. The bearer key does not encrypt traffic.",
                "Firewall the plugin port so only the proxy or trusted clients can reach it.",
                "A non-loopback bind logs a warning. That warning is not a substitute for a firewall.",
                "The server uses a bounded worker pool and queue. Slow clients and queue saturation remain a release-gate item, so do not treat the defaults as a load guarantee.",
              ],
            },
          ],
        },
        {
          id: "responses",
          nav: "Response model",
          title: "Understand the response envelope",
          blocks: [
            {
              t: "p",
              html:
                "Successful <code>/api/v1/**</code> responses have two top-level keys: <code>meta</code> and <code>data</code>. The health probes are the exception: they return a single <code>status</code> field and no envelope.",
            },
            {
              t: "table",
              head: ["Field", "Type", "Meaning"],
              rows: [
                ["<code>meta.apiVersion</code>", "<code>v1</code>", "Contract version. It is a constant in v1."],
                ["<code>meta.observedAt</code>", "ISO-8601 UTC", "When the platform snapshot was taken."],
                ["<code>meta.generatedAt</code>", "ISO-8601 UTC", "When this HTTP response was built."],
                ["<code>meta.dataAgeMs</code>", "integer", "Milliseconds between observation and response."],
                ["<code>meta.freshness</code>", "<code>FRESH</code> | <code>STALE</code>", "STALE when the snapshot is older than 5 seconds."],
                ["<code>data</code>", "object", "Route-specific payload; see the API reference."],
              ],
            },
            {
              t: "callout",
              tone: "cream",
              title: "Snapshot, not live query",
              html:
                "The HTTP workers never call the Paper or Velocity API. They read the latest immutable snapshot. A slow platform tick cannot stall an HTTP response, and an HTTP burst cannot stall the server.",
            },
          ],
        },
        {
          id: "errors",
          nav: "Errors and limits",
          title: "Errors and limits",
          blocks: [
            {
              t: "p",
              html:
                "Errors use one shape: <code>{ \"error\": { \"code\", \"message\", \"requestId\" } }</code>. The message is generic on purpose. The request ID is opaque and useful when correlating a client failure with server logs.",
            },
            {
              t: "table",
              head: ["Status", "Code", "When"],
              rows: [
                ["400", "<code>INVALID_REQUEST</code>", "Invalid, repeated or unknown query or path parameter."],
                ["401", "<code>UNAUTHORIZED</code>", "Missing or invalid bearer token."],
                ["404", "<code>NOT_FOUND</code>", "Unknown route, UUID or backend."],
                ["405", "<code>METHOD_NOT_ALLOWED</code>", "Method is not GET; response carries <code>Allow: GET</code>."],
                ["413", "<code>REQUEST_TOO_LARGE</code>", "Target, headers or body exceeds the limit."],
                ["429", "<code>RATE_LIMITED</code>", "Authenticated rate exhausted; <code>Retry-After: 1</code>."],
                ["500", "<code>INTERNAL_ERROR</code>", "Unexpected failure; details are not disclosed."],
                ["503", "<code>NOT_READY</code>", "Initial snapshot is not available."],
              ],
            },
            {
              t: "ul",
              items: [
                "<code>limit</code> is 1–100, default 50. <code>offset</code> is 0–100000, default 0.",
                "The global token bucket allows 30 requests per second with a burst of 60. Authentication runs before the rate limit, so unauthenticated traffic cannot spend a trusted client's quota.",
                "Only GET is accepted. The server checks the method before authentication for health routes, and before routing for API routes.",
                "Request targets are capped at 2048 characters, query strings at 1024, headers at 64, and connection count at 128 by default.",
              ],
            },
          ],
        },
        {
          id: "compatibility",
          nav: "Compatibility",
          title: "Compatibility and evidence",
          blocks: [
            {
              t: "p",
              html:
                "This matrix records what was actually built and run on 2026-12-02. It is not a promise that every patch release in a line works. Folia and Purpur are not claimed.",
            },
            {
              t: "table",
              head: ["Artifact", "Compile target", "Runtime", "Result"],
              rows: [
                ["<code>Netra-Paper-1.21.11.jar</code>", "Java 21", "Paper 1.21.11 build 132 / Java 21", "Health, auth, status, server, GET-only smoke"],
                ["<code>Netra-Paper-26.x.jar</code>", "Java 25", "Paper 26.1.2 build 74 / Java 25", "Same limited smoke assertions"],
                ["<code>Netra-Paper-26.x.jar</code>", "Java 25", "Paper 26.3 build 272 / Java 25", "Forward-compatibility lane; same limited smoke"],
                ["<code>Netra-Velocity.jar</code>", "Java 25", "Velocity 4.3.1 build 45 / Java 25", "Plugin load, auth, backend discovery, cached health"],
              ],
            },
            {
              t: "callout",
              tone: "orange",
              title: "What the smoke tests do not prove",
              html:
                "No Minecraft player joined during these tests. Modern forwarding, a real backend login, player-list population from a client, live health transitions, DAST, fuzzing and soak testing were not run. The measured versions are the evidence, not the whole version range.",
            },
          ],
        },
        {
          id: "release",
          nav: "Release status",
          title: "Release status: not ready",
          blocks: [
            {
              t: "p",
              html:
                "The release gate remains <strong>NOT READY</strong>. The clean build and hosted CI passed, but that does not close the integration and security gaps. Do not describe Netra as production-ready, and do not expose it to untrusted networks.",
            },
            {
              t: "ul",
              items: [
                "<strong>Passed:</strong> clean Gradle build on Java 21 and 25, 14 JUnit tests, OpenAPI 3.1 lint with Redocly, limited loopback smoke checks on the listed Paper and Velocity builds.",
                "<strong>Not run:</strong> real player join, modern forwarding handshake, backend login and live health transitions, DAST, fuzzing, slow-client and queue saturation, soak testing, tick-impact measurement, comprehensive dependency vulnerability and licence review.",
                "<strong>Consequence:</strong> health means a cached server-list ping, not a full application-health guarantee. Treat every number as an observation with a timestamp.",
              ],
            },
            {
              t: "callout",
              tone: "cream",
              title: "Where the evidence lives",
              html:
                "The source repository records the compatibility matrix, testing notes, threat model and release gate. The documentation site is a presentation of that record, not a replacement for it.",
            },
          ],
        },
        {
          id: "security",
          nav: "Security",
          title: "Security model",
          blocks: [
            {
              t: "p",
              html:
                "Netra is a read-only presence API. It exposes online identity and backend names, never control. There is no write route, no remote admin route and no chat, inventory, world or permission data.",
            },
            {
              t: "ul",
              items: [
                "Player responses are limited to UUID, username and, on Velocity, the current backend name.",
                "Backend addresses and player IP addresses are never returned. The server list comes from Velocity's registered-server collection.",
                "The API key is separate from Velocity's Minecraft forwarding secret. Rotating one does not rotate the other.",
                "CORS is disabled. The listener defaults to loopback. TLS is the operator's responsibility.",
                "Report vulnerabilities through GitHub Security Advisories for <code>motaz-darawsha/netra-api</code>. Do not test against public or third-party servers.",
              ],
            },
            {
              t: "callout",
              tone: "dark",
              title: "One limit worth repeating",
              html:
                "A bearer token authenticates but does not encrypt. If the key crosses a network you do not control, it is exposed. Terminate TLS, firewall the port, and keep the key in a secret manager.",
            },
          ],
        },
      ],
    },

    api: {
      title: "API reference — Netra v1",
      description:
        "Every Netra v1 route for Paper and Velocity: request examples, response payloads, parameters, fields, status codes and limits.",
      eyebrow: "API reference · v1",
      titleText: "Every route, every field.",
      lead:
        "Choose an edition, then read the request and the exact response. Routes marked Both exist on Paper and Velocity. Routes marked Velocity return 404 on Paper, and the reverse is true for Paper-only routes.",
      side: [
        ["Editions", "Paper / Velocity"],
        ["Auth", "Bearer"],
        ["Methods", "GET"],
        ["Base ports", "8765 / 8766"],
      ],
      intro: {
        title: "How to read this page",
        html:
          "The platform switch filters the page to one edition. Every example uses environment variables for the key, so the snippet never contains a credential. The base URL is editable and updates every request below it.",
      },
      groups: {
        core: { title: "Core routes", note: "Available on both editions. The payload differs where noted." },
        paper: { title: "Paper only", note: "These routes return 404 on Velocity." },
        velocity: { title: "Velocity only", note: "These routes return 404 on Paper." },
        health: { title: "Health probes", note: "Unauthenticated. They return a single status field, not the meta envelope." },
      },
      errorsTitle: "Error reference",
      errorsLead:
        "One error shape for every failure. The request ID is opaque; use it to correlate a client failure with server logs.",
      errorsFields: [
        ["error.code", "string", "Stable machine-readable code."],
        ["error.message", "string", "Generic description. It never includes secrets or stack traces."],
        ["error.requestId", "uuid", "Opaque identifier for this response."],
      ],
      limitsTitle: "Limits at a glance",
      limits: [
        ["Page size", "1–100 items"],
        ["Offset", "0–100000"],
        ["Rate", "30 req/s · burst 60"],
        ["Connections", "128"],
        ["Request target", "2048 chars"],
        ["Query string", "1024 chars"],
        ["Headers", "64"],
        ["Request timeout", "10 s"],
      ],
      envelopeTitle: "The envelope",
      envelopeText:
        "Every authenticated success returns meta and data. data is route-specific; meta is always the same five fields.",
    },
  },

  ar: {
    home: {
      title: "Netra API — واجهة قراءة فقط لـ Paper وVelocity",
      description:
        "حالة السيرفر واللاعبين المتصلين والسيرفرات الخلفية من سيرفرات ماينكرافت، بصيغة JSON للقراءة فقط. مفتاح واحد، ردود محدودة، وحقل حداثة في كل استجابة.",
      eyebrow: "واجهة REST للقراءة فقط · Paper + Velocity",
      titleLines: ["شبكتك،", "بصيغة JSON."],
      lead:
        "حالة السيرفر واللاعبين المتصلين والسيرفرات الخلفية من سيرفرات ماينكرافت. مفتاح واحد، ردود محدودة، وحقل حداثة في كل استجابة.",
      facts: [
        { n: "8", l: "مسارات" },
        { n: "2", l: "نسختان" },
        { n: "0", l: "عمليات كتابة" },
        { n: "30/ث", l: "حد المعدل" },
      ],
      caption: "GET /api/v1/status · عمرها 284 ms · FRESH",
      editions: {
        eyebrow: "نسختان",
        title: "نسختان، عقد واحد.",
        lead:
          "تجيب Paper عن سيرفر واحد. ويجيب Velocity عن الوكيل وكل سيرفر خلفي يعرفه. غلاف الاستجابة متطابق، لذا يمكن للعميل تبديل النسخة دون تغيير المحلّل.",
        paper: {
          name: "Paper",
          port: "127.0.0.1:8765",
          text:
            "لسيرفر Paper مستقل. تأتي الحالة وبيانات السيرفر وقائمة اللاعبين من لقطة واحدة غير قابلة للتغيير تُحدَّث كل ثانيتين.",
          routes: ["/status", "/server", "/players", "/players/{uuid}"],
          meta: [
            ["المسارات", "4"],
            ["اللقطة", "2 ث"],
            ["الهوية", "UUID + اسم المستخدم"],
            ["مسارات الكتابة", "0"],
          ],
          link: "افتح مسارات Paper",
        },
        velocity: {
          name: "Velocity",
          port: "127.0.0.1:8766",
          text:
            "لوكيل Velocity. يضيف السيرفرات الخلفية المسجلة وقوائم اللاعبين لكل سيرفر وحالة ping المخزنة. لا حاجة لإضافة Paper على السيرفرات الخلفية.",
          routes: [
            "/status",
            "/players",
            "/players/{uuid}",
            "/servers",
            "/servers/{name}",
            "/servers/{name}/players",
            "/servers/{name}/health",
          ],
          meta: [
            ["المسارات", "7"],
            ["اللقطة", "2 ث"],
            ["دورة ping", "10 ث"],
            ["مسارات الكتابة", "0"],
          ],
          link: "افتح مسارات Velocity",
        },
      },
      preview: {
        eyebrow: "طلب ← استجابة",
        title: "شاهد شكل الاستجابة.",
        lead:
          "كل استجابة ناجحة تحمل غلاف meta نفسه وكائن data خاصًا بالمسار. بدّل المسار لترى الطلب والحمولة الدقيقة.",
        tabs: [
          { id: "status", label: "الحالة", path: "/api/v1/status" },
          { id: "players", label: "اللاعبون", path: "/api/v1/players?limit=2" },
          { id: "health", label: "صحة خلفي", path: "/api/v1/servers/lobby/health" },
        ],
        note: "الأمثلة تستخدم أسماء خيالية وأوقاتًا ثابتة. الأرقام تصف لقطة، لا لحظة القراءة.",
      },
      promise: {
        eyebrow: "الغلاف",
        title: "ما الذي تعد به كل استجابة.",
        lead:
          "الحداثة جزء من العقد، لا فكرة لاحقة. كل حمولة تخبرك متى رُصدت المنصة، ومتى بُنيت الاستجابة، وعمر البيانات.",
        cells: [
          { n: "observedAt", l: "وقت UTC للقطة المنصة." },
          { n: "generatedAt", l: "وقت UTC لبناء الاستجابة." },
          { n: "dataAgeMs", l: "عمر اللقطة بالمللي ثانية." },
          { n: "FRESH", l: "أقل من 5 ثوانٍ. الأقدم يصبح STALE." },
        ],
        note:
          "تُحدَّث اللقطات كل ثانيتين افتراضيًا. قيمة STALE تعني أن اللقطة أقدم من خمس ثوانٍ، لا أن طلب HTTP فشل.",
      },
      readonly: {
        eyebrow: "نموذج الأمان",
        title: "القراءة فقط هي الميزة.",
        lead:
          "لا توجد واجهة إدارة عن بُعد لتعطيلها، لأنها لم تُبنَ. تعرض الواجهة الحضور، لا التحكم.",
        cards: [
          {
            title: "لا مسارات كتابة",
            text:
              "كل المسارات GET. لا توجد واجهة أوامر أو دردشة أو جرد أو عالم أو صلاحيات لتأمينها، ولا يُقبل جسم طلب.",
            icon: "lock",
          },
          {
            title: "هوية محدودة",
            text:
              "يكشف اللاعبون UUID واسم المستخدم فقط. عناوين السيرفرات الخلفية وعناوين IP للاعبين لا تغادر السيرفر. ويضيف Velocity اسم السيرفر الحالي.",
            icon: "eye",
          },
          {
            title: "حدود افتراضية",
            text:
              "الصفحات حتى 100 عنصر، والمعدل 30 طلبًا في الثانية مع دفعة 60، والاتصالات 128. أهداف الطلبات والترويسات محدودة أيضًا.",
            icon: "gauge",
          },
        ],
      },
      start: {
        eyebrow: "بداية سريعة",
        title: "ابدأ في ثلاث خطوات.",
        lead:
          "ثبّت الحزمة المناسبة لمنصتك، واقرأ المفتاح المولّد، وأرسل طلبًا واحدًا مصادقًا. يبقى المستمع على loopback حتى تضع وكيل TLS أمامه.",
        steps: [
          {
            n: "01",
            title: "ثبّت النسخة",
            text: "ضع حزمة Paper أو Velocity في plugins/ وشغّل السيرفر مرة واحدة.",
          },
          {
            n: "02",
            title: "اقرأ المفتاح",
            text: "يولّد البرنامج مفتاحًا بطول 256 بت في plugins/Netra/api-key.txt أو plugins/netra/api-key.txt.",
          },
          {
            n: "03",
            title: "أرسل طلبًا",
            text: "مرّر المفتاح كرمز Bearer. ابدأ بـ /api/v1/status ثم تنقّل في /api/v1/players.",
          },
        ],
        codeLabel: "أول طلب",
        code:
          'export NETRA_URL="http://127.0.0.1:8765"\nexport NETRA_KEY="$(cat plugins/Netra/api-key.txt)"\n\ncurl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "$NETRA_URL/api/v1/status" | jq',
      },
      banner: {
        title: "اقرأ العقد قبل أن تبني.",
        text:
          "يغطي الدليل التثبيت والمفاتيح والمستمع وحدود الإصدار. ويغطي المرجع كل مسار ومعامل وحقل وفشل.",
        primary: "اقرأ الدليل",
        secondary: "افتح مرجع API",
      },
    },

    guide: {
      title: "الدليل — التثبيت والمصادقة والطلب",
      description:
        "ثبّت Netra على Paper أو Velocity، واقرأ مفتاح API المولّد، وأبقِ المستمع على loopback، وافهم غلاف الاستجابة وأنماط الفشل.",
      eyebrow: "الدليل",
      titleText: "ثبّت Netra، ثم اقرأ مفتاحًا واحدًا.",
      lead:
        "حزمتان، منفذان، ونموذج مصادقة واحد. الواجهة للقراءة فقط من أول طلب، ويبقى المستمع على loopback حتى تضع وكيل TLS أمامه.",
      side: [
        ["الحزم", "3"],
        ["المنافذ", "8765 / 8766"],
        ["المصادقة", "Bearer"],
        ["الطرق", "GET"],
      ],
      sections: [
        {
          id: "requirements",
          nav: "ما تحتاجه",
          title: "ما تحتاجه",
          blocks: [
            {
              t: "p",
              html:
                "تصدر Netra كحزم منفصلة لـ Paper وVelocity. ثبّت الحزمة المطابقة للمنصة التي تشغّلها فقط. الخلط بينها غير مدعوم، ولا يُدّعى توافق Folia أو Purpur.",
            },
            {
              t: "table",
              head: ["الحزمة", "المنصة", "Java", "دليل التشغيل"],
              rows: [
                ["<code>Netra-Paper-1.21.11.jar</code>", "Paper 1.21.x", "21", "Paper 1.21.11 build 132"],
                ["<code>Netra-Paper-26.x.jar</code>", "Paper 26.x", "25", "Paper 26.1.2 build 74؛ 26.3 build 272"],
                ["<code>Netra-Velocity.jar</code>", "Velocity 4.x", "25", "Velocity 4.3.1 build 45"],
              ],
            },
            {
              t: "callout",
              tone: "orange",
              title: "معاينة محدودة",
              html:
                "Netra 1.0.0 ليست جاهزة للإنتاج. بوابة الإصدار <strong>NOT READY</strong>. اقرأ <a href=\"#release\">حالة الإصدار</a> قبل تعريض الواجهة لأي شيء خارج عميل اختبار.",
            },
          ],
        },
        {
          id: "install",
          nav: "التثبيت",
          title: "ثبّت الحزمة",
          blocks: [
            {
              t: "p",
              html:
                "ضع الحزمة في مجلد <code>plugins/</code> الخاص بالمنصة وشغّل السيرفر أو الوكيل مرة واحدة. ينشئ البرنامج مجلد بياناته، ويكتب إعدادًا افتراضيًا، ويبدأ المستمع، ويولّد مفتاح API عند أول بدء ناجح.",
            },
            {
              t: "platforms",
              paper: [
                {
                  t: "ol",
                  items: [
                    "نزّل <code>Netra-Paper-1.21.11.jar</code> لجافا 21، أو <code>Netra-Paper-26.x.jar</code> لجافا 25.",
                    "ضع الحزمة في <code>plugins/</code> وشغّل Paper.",
                    "افتح <code>plugins/Netra/config.yml</code>. المستمع الافتراضي هو <code>127.0.0.1:8765</code>.",
                    "اقرأ <code>plugins/Netra/api-key.txt</code>. هذا هو الاعتماد الوحيد الذي تقبله الواجهة.",
                  ],
                },
                {
                  t: "code",
                  label: "plugins/Netra/config.yml",
                  code:
                    'http:\n  bind-address: "127.0.0.1"\n  port: 8765\n  snapshot-interval-seconds: 2',
                },
              ],
              velocity: [
                {
                  t: "ol",
                  items: [
                    "نزّل <code>Netra-Velocity.jar</code> لجافا 25 وضعها في مجلد <code>plugins/</code> الخاص بالوكيل.",
                    "شغّل Velocity مرة واحدة. يسجل البرنامج نفسه باسم <code>netra</code> وينشئ <code>plugins/netra/</code>.",
                    "افتح <code>plugins/netra/config.yml</code>. المستمع الافتراضي هو <code>127.0.0.1:8766</code>.",
                    "اقرأ <code>plugins/netra/api-key.txt</code>. لا تثبّت نسخة Paper على السيرفرات الخلفية؛ يكتشفها Velocity من سجله.",
                  ],
                },
                {
                  t: "code",
                  label: "plugins/netra/config.yml",
                  code:
                    'http:\n  bind-address: "127.0.0.1"\n  port: 8766\n  snapshot-interval-seconds: 2\n  backend-ping-interval-seconds: 10',
                },
              ],
            },
            {
              t: "callout",
              tone: "cream",
              title: "يُقرأ الإعداد مرة واحدة عند البدء",
              html:
                "غيّر القيمة ثم أعد تشغيل السيرفر أو الوكيل. القيم غير الصالحة تُجهض البدء بدل الرجوع الصامت. حجم ملف الإعداد محدود بـ 16 كيلوبايت.",
            },
          ],
        },
        {
          id: "authentication",
          nav: "المصادقة",
          title: "صادق بمفتاح Bearer واحد",
          blocks: [
            {
              t: "p",
              html:
                "كل طلب إلى <code>/api/v1/**</code> يحتاج الترويسة <code>Authorization: Bearer &lt;API_KEY&gt;</code>. المفتاح رمز عشوائي معتم بطول 256 بت يُولَّد محليًا. ليس حساب ماينكرافت، ولا سر توجيه Velocity، ولا JWT.",
            },
            {
              t: "code",
              label: "الترويسة المطلوبة",
              code: "Authorization: Bearer $NETRA_KEY",
            },
            {
              t: "ul",
              items: [
                "تحفظ Paper المفتاح في <code>plugins/Netra/api-key.txt</code>، ويحفظه Velocity في <code>plugins/netra/api-key.txt</code>.",
                "على أنظمة POSIX يُقيَّد الملف بالقراءة والكتابة للمالك حيث يُدعم ذلك. اقرأه محليًا ومرّره عبر مدير أسرار.",
                "لا تضع المفتاح في سلسلة استعلام أو رابط أو مشكلة أو لقطة شاشة أو سجل. الواجهة لا تقبله هناك.",
                "للتدوير: أوقف السيرفر أو الوكيل، استبدل أو احذف <code>api-key.txt</code>، أعد التشغيل، ثم اقرأ المفتاح الجديد. يُرفض المفتاح السابق.",
              ],
            },
            {
              t: "callout",
              tone: "orange",
              title: "Bearer يصادق، وTLS يشفر",
              html:
                "الرمز يثبت هوية المتصل، لكنه لا يشفر الحركة. أبقِ المستمع على loopback، أو أنهِ HTTPS في وكيل عكسي يديره المشغّل، وأغلق منفذ الإضافة بجدار ناري أمام الواجهات الموثوقة.",
            },
          ],
        },
        {
          id: "first-request",
          nav: "أول طلب",
          title: "أرسل أول طلب",
          blocks: [
            {
              t: "p",
              html:
                "اقرأ المفتاح في متغير بيئة كي لا يظهر حرفيًا في سجل الأوامر. فحوص الصحة بلا مصادقة، لذا ابدأ بها إذا أردت فقط التأكد من أن المستمع حي.",
            },
            {
              t: "code",
              label: "فحوص الصحة",
              code:
                'curl --silent http://127.0.0.1:8765/health/live\n# {"status":"ok"}\n\ncurl --silent http://127.0.0.1:8765/health/ready\n# {"status":"ready"}',
            },
            {
              t: "code",
              label: "طلب حالة مصادق",
              code:
                'export NETRA_URL="http://127.0.0.1:8765"\nexport NETRA_KEY="$(cat plugins/Netra/api-key.txt)"\n\ncurl --silent --show-error \\\n  --header "Authorization: Bearer $NETRA_KEY" \\\n  "$NETRA_URL/api/v1/status" | jq',
            },
            {
              t: "code",
              label: "الاستجابة",
              code:
                '{\n  "meta": {\n    "apiVersion": "v1",\n    "observedAt": "2026-12-04T19:42:06.118Z",\n    "generatedAt": "2026-12-04T19:42:06.402Z",\n    "dataAgeMs": 284,\n    "freshness": "FRESH"\n  },\n  "data": {\n    "edition": "PAPER",\n    "serverName": "survival",\n    "onlinePlayers": 12,\n    "maxPlayers": 100\n  }\n}',
            },
            {
              t: "ul",
              items: [
                "استخدم <code>jq</code> للقراءة فقط؛ تعيد الواجهة دائمًا JSON مضغوطًا مع <code>Content-Type: application/json; charset=utf-8</code>.",
                "كل استجابة تحمل <code>Cache-Control: no-store</code>. خزّن مؤقتًا على العميل عن قصد إذا احتجت.",
                "على Velocity استخدم المنفذ <code>8766</code> والترويسة نفسها. ابدأ بـ <code>/api/v1/status</code> ثم جرّب <code>/api/v1/servers</code>.",
              ],
            },
          ],
        },
        {
          id: "listener",
          nav: "المستمع",
          title: "شغّل المستمع",
          blocks: [
            {
              t: "p",
              html:
                "عنوان الربط الافتراضي هو <code>127.0.0.1</code>. هذا مقصود: صُممت الواجهة لتقف خلف وكيل عكسي محلي أو شبكة خاصة أو جدار ناري، لا على الإنترنت العام مباشرة.",
            },
            {
              t: "table",
              head: ["الإعداد", "Paper", "Velocity"],
              rows: [
                ["<code>bind-address</code>", "<code>127.0.0.1</code>", "<code>127.0.0.1</code>"],
                ["<code>port</code>", "<code>8765</code>", "<code>8766</code>"],
                ["<code>snapshot-interval-seconds</code>", "1–300، الافتراضي 2", "1–300، الافتراضي 2"],
                ["<code>backend-ping-interval-seconds</code>", "—", "2–3600، الافتراضي 10"],
                ["CORS", "معطّل", "معطّل"],
                ["أجسام الطلبات", "مرفوضة بـ 413", "مرفوضة بـ 413"],
              ],
            },
            {
              t: "ul",
              items: [
                "أنهِ HTTPS خارج الإضافة. مفتاح Bearer لا يشفر الحركة.",
                "أغلق منفذ الإضافة بجدار ناري كي لا يصل إليه إلا الوكيل أو العملاء الموثوقون.",
                "الربط خارج loopback يسجل تحذيرًا. التحذير ليس بديلًا عن جدار ناري.",
                "يستخدم السيرفر مجموعة عمال وطابورًا محدودين. العملاء البطيئون وإشباع الطابور بند مفتوح في بوابة الإصدار، فلا تعتبر الافتراضات ضمان حمل.",
              ],
            },
          ],
        },
        {
          id: "responses",
          nav: "نموذج الاستجابة",
          title: "افهم غلاف الاستجابة",
          blocks: [
            {
              t: "p",
              html:
                "الاستجابات الناجحة في <code>/api/v1/**</code> تحمل مفتاحين علويين: <code>meta</code> و<code>data</code>. فحوص الصحة استثناء: تعيد حقل <code>status</code> واحدًا بلا غلاف.",
            },
            {
              t: "table",
              head: ["الحقل", "النوع", "المعنى"],
              rows: [
                ["<code>meta.apiVersion</code>", "<code>v1</code>", "إصدار العقد. ثابت في v1."],
                ["<code>meta.observedAt</code>", "ISO-8601 UTC", "وقت أخذ لقطة المنصة."],
                ["<code>meta.generatedAt</code>", "ISO-8601 UTC", "وقت بناء استجابة HTTP هذه."],
                ["<code>meta.dataAgeMs</code>", "integer", "المللي ثانية بين الرصد والاستجابة."],
                ["<code>meta.freshness</code>", "<code>FRESH</code> | <code>STALE</code>", "تصبح STALE عندما تتجاوز اللقطة 5 ثوانٍ."],
                ["<code>data</code>", "object", "حمولة خاصة بالمسار؛ راجع مرجع API."],
              ],
            },
            {
              t: "callout",
              tone: "cream",
              title: "لقطة، لا استعلام حي",
              html:
                "عمال HTTP لا يستدعون واجهة Paper أو Velocity أبدًا. يقرؤون أحدث لقطة غير قابلة للتغيير. لا يمكن لبطء المنصة أن يعلّق استجابة HTTP، ولا لاندفاع HTTP أن يعلّق السيرفر.",
            },
          ],
        },
        {
          id: "errors",
          nav: "الأخطاء والحدود",
          title: "الأخطاء والحدود",
          blocks: [
            {
              t: "p",
              html:
                "تستخدم الأخطاء شكلًا واحدًا: <code>{ \"error\": { \"code\", \"message\", \"requestId\" } }</code>. الرسالة عامة عمدًا. معرّف الطلب معتم ومفيد لمطابقة فشل العميل مع سجلات السيرفر.",
            },
            {
              t: "table",
              head: ["الحالة", "الرمز", "متى"],
              rows: [
                ["400", "<code>INVALID_REQUEST</code>", "معامل استعلام أو مسار غير صالح أو مكرر أو غير معروف."],
                ["401", "<code>UNAUTHORIZED</code>", "رمز Bearer مفقود أو غير صالح."],
                ["404", "<code>NOT_FOUND</code>", "مسار أو UUID أو سيرفر خلفي غير معروف."],
                ["405", "<code>METHOD_NOT_ALLOWED</code>", "الطريقة ليست GET؛ الاستجابة تحمل <code>Allow: GET</code>."],
                ["413", "<code>REQUEST_TOO_LARGE</code>", "الهدف أو الترويسات أو الجسم يتجاوز الحد."],
                ["429", "<code>RATE_LIMITED</code>", "استُهلك المعدل بعد المصادقة؛ <code>Retry-After: 1</code>."],
                ["500", "<code>INTERNAL_ERROR</code>", "فشل غير متوقع؛ لا تُكشف التفاصيل."],
                ["503", "<code>NOT_READY</code>", "أول لقطة غير متاحة."],
              ],
            },
            {
              t: "ul",
              items: [
                "<code>limit</code> بين 1–100 والافتراضي 50. <code>offset</code> بين 0–100000 والافتراضي 0.",
                "دلو الرموز العام يسمح بـ 30 طلبًا في الثانية مع دفعة 60. المصادقة تسبق حد المعدل، فلا يمكن لحركة غير مصادقة أن تستهلك حصة عميل موثوق.",
                "تُقبل GET فقط. يفحص السيرفر الطريقة قبل المصادقة لمسارات الصحة، وقبل التوجيه لمسارات API.",
                "أهداف الطلبات محدودة بـ 2048 حرفًا، وسلاسل الاستعلام بـ 1024، والترويسات بـ 64، وعدد الاتصالات بـ 128 افتراضيًا.",
              ],
            },
          ],
        },
        {
          id: "compatibility",
          nav: "التوافق",
          title: "التوافق والأدلة",
          blocks: [
            {
              t: "p",
              html:
                "هذه المصفوفة تسجل ما بُني وشُغّل فعليًا في 2026-12-02. ليست وعدًا بأن كل إصدار تصحيحي في السلسلة يعمل. لا يُدّعى توافق Folia أو Purpur.",
            },
            {
              t: "table",
              head: ["الحزمة", "هدف الترجمة", "بيئة التشغيل", "النتيجة"],
              rows: [
                ["<code>Netra-Paper-1.21.11.jar</code>", "Java 21", "Paper 1.21.11 build 132 / Java 21", "صحة، مصادقة، حالة، سيرفر، فحص GET فقط"],
                ["<code>Netra-Paper-26.x.jar</code>", "Java 25", "Paper 26.1.2 build 74 / Java 25", "فحوص دخان محدودة مماثلة"],
                ["<code>Netra-Paper-26.x.jar</code>", "Java 25", "Paper 26.3 build 272 / Java 25", "مسار توافق أمامي؛ فحوص محدودة"],
                ["<code>Netra-Velocity.jar</code>", "Java 25", "Velocity 4.3.1 build 45 / Java 25", "تحميل الإضافة، مصادقة، اكتشاف الخلفيات، صحة مخزنة"],
              ],
            },
            {
              t: "callout",
              tone: "orange",
              title: "ما لا تثبته فحوص الدخان",
              html:
                "لم ينضم أي لاعب ماينكرافت أثناء هذه الاختبارات. لم يُجرَّب التوجيه الحديث، ولا تسجيل دخول خلفي حقيقي، ولا امتلاء قائمة اللاعبين من عميل، ولا انتقالات الصحة الحية، ولا DAST أو fuzzing أو اختبار الحمل الممتد. الإصدارات المقاسة هي الدليل، لا كل نطاق الإصدارات.",
            },
          ],
        },
        {
          id: "release",
          nav: "حالة الإصدار",
          title: "حالة الإصدار: غير جاهز",
          blocks: [
            {
              t: "p",
              html:
                "تبقى بوابة الإصدار <strong>NOT READY</strong>. نجح البناء النظيف وCI المستضاف، لكن ذلك لا يغلق فجوات التكامل والأمان. لا تصف Netra بأنها جاهزة للإنتاج، ولا تعرّضها لشبكات غير موثوقة.",
            },
            {
              t: "ul",
              items: [
                "<strong>نجح:</strong> بناء Gradle نظيف على Java 21 و25، و14 اختبار JUnit، وفحص OpenAPI 3.1 بـ Redocly، وفحوص دخان محدودة على loopback لإصدارات Paper وVelocity المذكورة.",
                "<strong>لم يُجرَّب:</strong> انضمام لاعب حقيقي، مصافحة التوجيه الحديث، تسجيل دخول خلفي وانتقالات صحة حية، DAST، fuzzing، عميل بطيء وإشباع الطابور، اختبار حمل ممتد، قياس تأثير التِك، ومراجعة شاملة لثغرات الاعتماديات والتراخيص.",
                "<strong>النتيجة:</strong> الصحة تعني ping مخزنًا لقائمة السيرفرات، لا ضمانًا كاملًا لصحة التطبيق. تعامل مع كل رقم كرصد له وقت.",
              ],
            },
            {
              t: "callout",
              tone: "cream",
              title: "أين توجد الأدلة",
              html:
                "يسجل مستودع المصدر مصفوفة التوافق وملاحظات الاختبار ونموذج التهديد وبوابة الإصدار. موقع التوثيق عرض لهذا السجل، وليس بديلًا عنه.",
            },
          ],
        },
        {
          id: "security",
          nav: "الأمان",
          title: "نموذج الأمان",
          blocks: [
            {
              t: "p",
              html:
                "Netra واجهة حضور للقراءة فقط. تكشف هوية متصلة وأسماء سيرفرات خلفية، لا تحكمًا. لا يوجد مسار كتابة ولا إدارة عن بُعد ولا دردشة أو جرد أو عالم أو صلاحيات.",
            },
            {
              t: "ul",
              items: [
                "تقتصر استجابات اللاعبين على UUID واسم المستخدم، وعلى Velocity اسم السيرفر الخلفي الحالي.",
                "لا تُعاد عناوين السيرفرات الخلفية ولا عناوين IP للاعبين. تأتي قائمة السيرفرات من مجموعة السيرفرات المسجلة في Velocity.",
                "مفتاح API منفصل عن سر توجيه ماينكرافت في Velocity. تدوير أحدهما لا يدوّر الآخر.",
                "CORS معطّل. المستمع افتراضيًا على loopback. TLS مسؤولية المشغّل.",
                "أبلغ عن الثغرات عبر GitHub Security Advisories لمستودع <code>motaz-darawsha/netra-api</code>. لا تختبر على سيرفرات عامة أو تابعة لطرف ثالث.",
              ],
            },
            {
              t: "callout",
              tone: "dark",
              title: "حد يستحق التكرار",
              html:
                "رمز Bearer يصادق لكنه لا يشفر. إذا عبر المفتاح شبكة لا تتحكم بها فقد انكشف. أنهِ TLS، وأغلق المنفذ، واحفظ المفتاح في مدير أسرار.",
            },
          ],
        },
      ],
    },

    api: {
      title: "مرجع API — Netra v1",
      description:
        "كل مسارات Netra v1 لـ Paper وVelocity: أمثلة الطلبات، وحمولات الاستجابة، والمعاملات، والحقول، ورموز الحالة، والحدود.",
      eyebrow: "مرجع API · v1",
      titleText: "كل مسار، وكل حقل.",
      lead:
        "اختر نسخة، ثم اقرأ الطلب والاستجابة الدقيقة. المسارات المعلّمة Both موجودة في Paper وVelocity. مسارات Velocity تعيد 404 على Paper، والعكس صحيح لمسارات Paper.",
      side: [
        ["النسخ", "Paper / Velocity"],
        ["المصادقة", "Bearer"],
        ["الطرق", "GET"],
        ["المنافذ", "8765 / 8766"],
      ],
      intro: {
        title: "كيف تقرأ هذه الصفحة",
        html:
          "مرشّح المنصة يحصر الصفحة في نسخة واحدة. كل مثال يستخدم متغيرات بيئة للمفتاح، فلا يحتوي المقطع على اعتماد. عنوان الأساس قابل للتعديل ويحدّث كل طلب أسفله.",
      },
      groups: {
        core: { title: "المسارات الأساسية", note: "متاحة في النسختين. تختلف الحمولة حيث يُذكر." },
        paper: { title: "Paper فقط", note: "تعيد هذه المسارات 404 على Velocity." },
        velocity: { title: "Velocity فقط", note: "تعيد هذه المسارات 404 على Paper." },
        health: { title: "فحوص الصحة", note: "بلا مصادقة. تعيد حقل status واحدًا، لا غلاف meta." },
      },
      errorsTitle: "مرجع الأخطاء",
      errorsLead:
        "شكل خطأ واحد لكل فشل. معرّف الطلب معتم؛ استخدمه لمطابقة فشل العميل مع سجلات السيرفر.",
      errorsFields: [
        ["error.code", "string", "رمز ثابت قابل للقراءة آليًا."],
        ["error.message", "string", "وصف عام. لا يتضمن أسرارًا أو تتبعات."],
        ["error.requestId", "uuid", "معرّف معتم لهذه الاستجابة."],
      ],
      limitsTitle: "الحدود باختصار",
      limits: [
        ["حجم الصفحة", "1–100 عنصر"],
        ["الإزاحة", "0–100000"],
        ["المعدل", "30 طلب/ث · دفعة 60"],
        ["الاتصالات", "128"],
        ["هدف الطلب", "2048 حرفًا"],
        ["سلسلة الاستعلام", "1024 حرفًا"],
        ["الترويسات", "64"],
        ["مهلة الطلب", "10 ث"],
      ],
      envelopeTitle: "الغلاف",
      envelopeText:
        "كل نجاح مصادق يعيد meta وdata. data خاصة بالمسار؛ وmeta هي الحقول الخمسة نفسها دائمًا.",
    },
  },
};
