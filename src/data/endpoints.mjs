const T = "2026-12-04T19:42:06.118Z";
const G = "2026-12-04T19:42:06.402Z";
const CID = "9b2f0b7e-6e0b-4a57-9f4e-2a7c8d1f3a55";

const meta = {
  apiVersion: "v1",
  observedAt: T,
  generatedAt: G,
  dataAgeMs: 284,
  freshness: "FRESH",
};

const envelope = (data) => ({ meta, data });

const error = (code, message) => ({
  error: { code, message, requestId: CID },
});

const unauthorized = error("UNAUTHORIZED", "A valid bearer token is required.");
const notFound = error("NOT_FOUND", "Resource not found.");
const notReady = error("NOT_READY", "API is not ready.");
const invalidUuid = error("INVALID_REQUEST", "Player UUID is invalid.");
const invalidLimit = error("INVALID_REQUEST", "limit is out of range.");

const statusPaper = envelope({
  edition: "PAPER",
  serverName: "survival",
  onlinePlayers: 12,
  maxPlayers: 100,
});

const statusVelocity = envelope({
  edition: "VELOCITY",
  serverName: "proxy",
  onlinePlayers: 37,
  registeredServers: 4,
  onlineServers: 3,
});

const playersPaper = envelope({
  items: [
    { uuid: "8f14e45f-ceea-467f-a8d7-1c2f4b9e6a01", username: "Mira_" },
    { uuid: "c9f0f895-fb98-4c1e-9a3a-6b7d2e8c4f12", username: "Karim_22" },
  ],
  pagination: { limit: 2, offset: 0, total: 12 },
});

const playersVelocity = envelope({
  items: [
    { uuid: "8f14e45f-ceea-467f-a8d7-1c2f4b9e6a01", username: "Mira_", serverName: "lobby" },
    { uuid: "c9f0f895-fb98-4c1e-9a3a-6b7d2e8c4f12", username: "Karim_22", serverName: "survival" },
  ],
  pagination: { limit: 2, offset: 0, total: 37 },
});

const playerPaper = envelope({
  uuid: "8f14e45f-ceea-467f-a8d7-1c2f4b9e6a01",
  username: "Mira_",
});

const playerVelocity = envelope({
  uuid: "8f14e45f-ceea-467f-a8d7-1c2f4b9e6a01",
  username: "Mira_",
  serverName: "lobby",
});

const serverPaper = envelope({
  name: "survival",
  implementation: "Paper",
  version: "1.21.11",
  javaVersion: "21.0.13.1",
});

const serversVelocity = envelope({
  items: [
    { name: "lobby", health: "ONLINE", pingMs: 18, checkedAt: "2026-12-04T19:42:02.007Z" },
    { name: "survival", health: "ONLINE", pingMs: 24, checkedAt: "2026-12-04T19:42:02.043Z" },
    { name: "creative", health: "STALE", pingMs: 61, checkedAt: "2026-12-04T19:41:31.512Z" },
  ],
  total: 3,
});

const lobby = envelope({
  name: "lobby",
  health: "ONLINE",
  pingMs: 18,
  checkedAt: "2026-12-04T19:42:02.007Z",
});

const serverPlayersVelocity = envelope({
  items: [
    { uuid: "8f14e45f-ceea-467f-a8d7-1c2f4b9e6a01", username: "Mira_", serverName: "lobby" },
    { uuid: "a3d1c7e2-5f4b-4b8a-9c6d-2e1f0a9b8c77", username: "Samer", serverName: "lobby" },
  ],
  pagination: { limit: 2, offset: 0, total: 14 },
});

const healthLive = { status: "ok" };
const healthReady = { status: "ready" };
const healthNotReady = { status: "not_ready" };

const noteAuth = {
  en: "Authenticated. Send Authorization: Bearer <API_KEY>.",
  ar: "يتطلب مصادقة. أرسل الترويسة Authorization: Bearer <API_KEY>.",
};

export const endpoints = [
  {
    id: "status",
    group: "core",
    platforms: ["paper", "velocity"],
    path: "/api/v1/status",
    examplePath: "/api/v1/status",
    summary: {
      en: "Server or network status in one snapshot.",
      ar: "حالة السيرفر أو الشبكة في لقطة واحدة.",
    },
    desc: {
      en: "Returns the edition, the platform-reported name, the number of online players, and edition-specific totals. Paper adds maxPlayers. Velocity adds registeredServers and onlineServers. The numbers describe the snapshot at meta.observedAt, not the instant you read the response.",
      ar: "يعيد النسخة، والاسم كما يبلّغ عنه النظام، وعدد اللاعبين المتصلين، وإجماليات خاصة بكل نسخة. تضيف Paper حقل maxPlayers، ويضيف Velocity الحقلين registeredServers و onlineServers. الأرقام تصف اللقطة عند meta.observedAt، لا لحظة قراءة الاستجابة.",
    },
    notes: [
      {
        en: "onlineServers counts backends whose most recent ping is ONLINE. It is not an application-health check.",
        ar: "يعدّ onlineServers السيرفرات الخلفية التي كانت آخر عملية ping لها ONLINE. هذا ليس فحصًا لصحة التطبيق نفسه.",
      },
    ],
    params: [],
    fields: [
      { name: "data.edition", type: "PAPER | VELOCITY", desc: { en: "Edition that produced the snapshot.", ar: "النسخة التي أنتجت اللقطة." } },
      { name: "data.serverName", type: "string", desc: { en: "Name reported by the platform.", ar: "الاسم الذي يبلّغ عنه النظام." } },
      { name: "data.onlinePlayers", type: "integer", desc: { en: "Players in the current snapshot.", ar: "اللاعبون في اللقطة الحالية." } },
      { name: "data.maxPlayers", type: "integer?", desc: { en: "Paper only. Omitted on Velocity.", ar: "في Paper فقط. يُحذف في Velocity." } },
      { name: "data.registeredServers", type: "integer", desc: { en: "Velocity only. Registered backend count.", ar: "في Velocity فقط. عدد السيرفرات الخلفية المسجلة." } },
      { name: "data.onlineServers", type: "integer", desc: { en: "Velocity only. Backends with cached ONLINE health.", ar: "في Velocity فقط. السيرفرات ذات الحالة ONLINE المخزنة." } },
    ],
    responses: [
      { status: 200, body: statusPaper, note: { en: "Paper. Velocity returns registeredServers and onlineServers instead of maxPlayers.", ar: "Paper. أما Velocity فيعيد registeredServers و onlineServers بدل maxPlayers." } },
      { status: 200, body: statusVelocity, note: { en: "Velocity variant of the same route.", ar: "نسخة Velocity من المسار نفسه." } },
      { status: 401, body: unauthorized },
      { status: 503, body: notReady },
    ],
  },
  {
    id: "players",
    group: "core",
    platforms: ["paper", "velocity"],
    path: "/api/v1/players",
    examplePath: "/api/v1/players?limit=2&offset=0",
    summary: {
      en: "List online players with bounded pagination.",
      ar: "اعرض اللاعبين المتصلين مع ترقيم صفحات محدود.",
    },
    desc: {
      en: "Returns a page of currently online players. Each item carries a UUID and username; Velocity also names the backend the proxy currently associates with the player. Pagination is applied after any backend filter, and order is not guaranteed.",
      ar: "يعيد صفحة من اللاعبين المتصلين حاليًا. كل عنصر يحمل UUID واسم المستخدم؛ ويضيف Velocity اسم السيرفر الخلفي الذي يربطه الوكيل باللاعب حاليًا. يُطبّق الترقيم بعد أي تصفية حسب السيرفر الخلفي، والترتيب غير مضمون.",
    },
    notes: [
      {
        en: "limit accepts 1–100 (default 50). offset accepts 0–100000 (default 0). Repeated or unknown query parameters return 400.",
        ar: "يقبل limit القيم 1–100 (الافتراضي 50)، ويقبل offset القيم 0–100000 (الافتراضي 0). المعاملات المكررة أو غير المعروفة تعيد 400.",
      },
    ],
    params: [
      { name: "limit", where: "query", type: "integer", required: false, def: "50", desc: { en: "Page size, 1–100.", ar: "حجم الصفحة، 1–100." } },
      { name: "offset", where: "query", type: "integer", required: false, def: "0", desc: { en: "Items to skip, 0–100000.", ar: "عدد العناصر المتجاوزة، 0–100000." } },
    ],
    fields: [
      { name: "data.items[].uuid", type: "uuid", desc: { en: "Player UUID.", ar: "معرّف اللاعب UUID." } },
      { name: "data.items[].username", type: "string", desc: { en: "Current username, up to 64 characters.", ar: "اسم المستخدم الحالي، حتى 64 حرفًا." } },
      { name: "data.items[].serverName", type: "string?", desc: { en: "Velocity only. Known current backend.", ar: "في Velocity فقط. السيرفر الخلفي الحالي المعروف." } },
      { name: "data.pagination", type: "object", desc: { en: "limit, offset and total after filtering.", ar: "limit و offset و total بعد التصفية." } },
    ],
    responses: [
      { status: 200, body: playersPaper, note: { en: "Paper. No serverName on player items.", ar: "Paper. لا يوجد serverName في عناصر اللاعبين." } },
      { status: 200, body: playersVelocity, note: { en: "Velocity. Items add the current backend name.", ar: "Velocity. تضيف العناصر اسم السيرفر الخلفي الحالي." } },
      { status: 400, body: invalidLimit },
      { status: 401, body: unauthorized },
    ],
  },
  {
    id: "player",
    group: "core",
    platforms: ["paper", "velocity"],
    path: "/api/v1/players/{uuid}",
    examplePath: "/api/v1/players/8f14e45f-ceea-467f-a8d7-1c2f4b9e6a01",
    summary: {
      en: "Get one currently online player by UUID.",
      ar: "احصل على لاعب متصل واحد عبر UUID.",
    },
    desc: {
      en: "Returns the player only while they are in the current snapshot. A player who logs off between snapshots may still appear for up to one refresh interval. An unknown or offline UUID returns 404; a malformed UUID returns 400.",
      ar: "يعيد اللاعب فقط ما دام في اللقطة الحالية. قد يظهر اللاعب الذي خرج بين لقطتين لمدة دورة تحديث واحدة. يعيد UUID غير المعروف أو غير المتصل 404، ويعيد UUID غير الصالح 400.",
    },
    notes: [],
    params: [
      { name: "uuid", where: "path", type: "uuid", required: true, def: "—", desc: { en: "Exact player UUID, hyphenated.", ar: "UUID اللاعب الكامل مع الشرطات." } },
    ],
    fields: [
      { name: "data.uuid", type: "uuid", desc: { en: "Player UUID.", ar: "معرّف اللاعب UUID." } },
      { name: "data.username", type: "string", desc: { en: "Current username.", ar: "اسم المستخدم الحالي." } },
      { name: "data.serverName", type: "string?", desc: { en: "Velocity only. Known current backend.", ar: "في Velocity فقط. السيرفر الخلفي الحالي المعروف." } },
    ],
    responses: [
      { status: 200, body: playerPaper },
      { status: 200, body: playerVelocity, note: { en: "Velocity variant.", ar: "نسخة Velocity." } },
      { status: 400, body: invalidUuid },
      { status: 404, body: notFound },
    ],
  },
  {
    id: "server",
    group: "paper",
    platforms: ["paper"],
    path: "/api/v1/server",
    examplePath: "/api/v1/server",
    summary: {
      en: "Paper server metadata.",
      ar: "بيانات سيرفر Paper الوصفية.",
    },
    desc: {
      en: "Returns the server name, implementation, software version and Java version reported by Paper. This route exists only on the Paper edition; on Velocity the same path returns 404.",
      ar: "يعيد اسم السيرفر والتطبيق وإصدار البرنامج وإصدار Java كما يبلّغ عنها Paper. يوجد هذا المسار في نسخة Paper فقط؛ وعلى Velocity يعيد المسار نفسه 404.",
    },
    notes: [],
    params: [],
    fields: [
      { name: "data.name", type: "string", desc: { en: "Server name from Paper.", ar: "اسم السيرفر من Paper." } },
      { name: "data.implementation", type: "string", desc: { en: "Always Paper on this route.", ar: "دائمًا Paper في هذا المسار." } },
      { name: "data.version", type: "string", desc: { en: "Platform software version.", ar: "إصدار برنامج المنصة." } },
      { name: "data.javaVersion", type: "string", desc: { en: "JVM version string.", ar: "نص إصدار JVM." } },
    ],
    responses: [
      { status: 200, body: serverPaper },
      { status: 401, body: unauthorized },
    ],
  },
  {
    id: "servers",
    group: "velocity",
    platforms: ["velocity"],
    path: "/api/v1/servers",
    examplePath: "/api/v1/servers",
    summary: {
      en: "List registered Velocity backends.",
      ar: "اعرض السيرفرات الخلفية المسجلة في Velocity.",
    },
    desc: {
      en: "Returns every backend registered in the proxy, with cached ping health. Names come from Velocity's registry; backend addresses are never returned. The list is a snapshot, not a live query of each server.",
      ar: "يعيد كل سيرفر خلفي مسجل في الوكيل مع حالة ping المخزنة. تأتي الأسماء من سجل Velocity، ولا تُعاد عناوين السيرفرات الخلفية أبدًا. القائمة لقطة، وليست استعلامًا حيًا من كل سيرفر.",
    },
    notes: [
      {
        en: "ONLINE means the most recent scheduled server-list ping succeeded. It is not proof that the backend application is healthy.",
        ar: "تعني ONLINE أن آخر ping مجدول لقائمة السيرفرات نجح. هذا لا يثبت أن تطبيق السيرفر الخلفي سليم.",
      },
    ],
    params: [],
    fields: [
      { name: "data.items[].name", type: "string", desc: { en: "Registered backend name, 1–64 safe characters.", ar: "اسم السيرفر الخلفي، 1–64 حرفًا آمنًا." } },
      { name: "data.items[].health", type: "UNKNOWN | ONLINE | OFFLINE | STALE", desc: { en: "Cached ping health.", ar: "حالة ping المخزنة." } },
      { name: "data.items[].pingMs", type: "integer?", desc: { en: "Last measured ping, or null.", ar: "آخر ping مقاس، أو null." } },
      { name: "data.items[].checkedAt", type: "timestamp?", desc: { en: "When the ping was checked, or null.", ar: "وقت فحص ping، أو null." } },
      { name: "data.total", type: "integer", desc: { en: "Registered backend count.", ar: "عدد السيرفرات الخلفية المسجلة." } },
    ],
    responses: [
      { status: 200, body: serversVelocity },
      { status: 401, body: unauthorized },
    ],
  },
  {
    id: "server-detail",
    group: "velocity",
    platforms: ["velocity"],
    path: "/api/v1/servers/{serverName}",
    examplePath: "/api/v1/servers/lobby",
    summary: {
      en: "Get one registered backend.",
      ar: "احصل على سيرفر خلفي مسجل واحد.",
    },
    desc: {
      en: "Returns the registered backend and its cached health. The name must match ^[A-Za-z0-9_-]{1,64}$. An unknown backend returns 404. The response is identical to the health route.",
      ar: "يعيد السيرفر الخلفي المسجل وحالته المخزنة. يجب أن يطابق الاسم ^[A-Za-z0-9_-]{1,64}$. يعيد السيرفر غير المعروف 404. الاستجابة مطابقة لاستجابة مسار الصحة.",
    },
    notes: [],
    params: [
      { name: "serverName", where: "path", type: "string", required: true, def: "—", desc: { en: "Registered backend name.", ar: "اسم السيرفر الخلفي المسجل." } },
    ],
    fields: [
      { name: "data.name", type: "string", desc: { en: "Backend name.", ar: "اسم السيرفر الخلفي." } },
      { name: "data.health", type: "enum", desc: { en: "Cached ping health.", ar: "حالة ping المخزنة." } },
      { name: "data.pingMs", type: "integer?", desc: { en: "Last ping in milliseconds, or null.", ar: "آخر ping بالمللي ثانية، أو null." } },
      { name: "data.checkedAt", type: "timestamp?", desc: { en: "Last ping timestamp, or null.", ar: "وقت آخر ping، أو null." } },
    ],
    responses: [
      { status: 200, body: lobby },
      { status: 404, body: notFound },
      { status: 401, body: unauthorized },
    ],
  },
  {
    id: "server-players",
    group: "velocity",
    platforms: ["velocity"],
    path: "/api/v1/servers/{serverName}/players",
    examplePath: "/api/v1/servers/lobby/players?limit=2&offset=0",
    summary: {
      en: "List proxy-connected players on one backend.",
      ar: "اعرض اللاعبين المتصلين عبر الوكيل على سيرفر خلفي واحد.",
    },
    desc: {
      en: "Filters the proxy's online-player snapshot by the backend currently associated with each player, then paginates. With no players on that backend the page is empty and total is 0. An unknown backend returns 404.",
      ar: "تُصفّى لقطة اللاعبين المتصلين في الوكيل حسب السيرفر الخلفي المرتبط بكل لاعب، ثم تُطبّق الصفحات. إذا لم يوجد لاعبون على ذلك السيرفر تكون الصفحة فارغة و total صفرًا. يعيد السيرفر غير المعروف 404.",
    },
    notes: [
      {
        en: "A player is counted on one backend at a time, based on the proxy's current association.",
        ar: "يُحتسب اللاعب على سيرفر خلفي واحد في كل لحظة، وفق ربط الوكيل الحالي.",
      },
    ],
    params: [
      { name: "serverName", where: "path", type: "string", required: true, def: "—", desc: { en: "Registered backend name.", ar: "اسم السيرفر الخلفي المسجل." } },
      { name: "limit", where: "query", type: "integer", required: false, def: "50", desc: { en: "Page size, 1–100.", ar: "حجم الصفحة، 1–100." } },
      { name: "offset", where: "query", type: "integer", required: false, def: "0", desc: { en: "Items to skip, 0–100000.", ar: "عدد العناصر المتجاوزة، 0–100000." } },
    ],
    fields: [
      { name: "data.items[].uuid", type: "uuid", desc: { en: "Player UUID.", ar: "معرّف اللاعب." } },
      { name: "data.items[].username", type: "string", desc: { en: "Current username.", ar: "اسم المستخدم الحالي." } },
      { name: "data.items[].serverName", type: "string", desc: { en: "The filtered backend name.", ar: "اسم السيرفر الخلفي المصفّى." } },
      { name: "data.pagination", type: "object", desc: { en: "limit, offset, total for this backend.", ar: "limit و offset و total لهذا السيرفر." } },
    ],
    responses: [
      { status: 200, body: serverPlayersVelocity },
      { status: 404, body: notFound },
      { status: 401, body: unauthorized },
    ],
  },
  {
    id: "server-health",
    group: "velocity",
    platforms: ["velocity"],
    path: "/api/v1/servers/{serverName}/health",
    examplePath: "/api/v1/servers/lobby/health",
    summary: {
      en: "Get cached backend ping health.",
      ar: "احصل على حالة ping المخزنة للسيرفر الخلفي.",
    },
    desc: {
      en: "Returns the same four fields as the backend route: name, health, pingMs and checkedAt. Health becomes STALE when the last check is older than max(30 seconds, three ping intervals). A successful ping is not a full application-health guarantee.",
      ar: "يعيد الحقول الأربعة نفسها الموجودة في مسار السيرفر الخلفي: name وhealth وpingMs وcheckedAt. تصبح الحالة STALE عندما يكون آخر فحص أقدم من max(30 ثانية، ثلاث دورات ping). نجاح ping ليس ضمانًا لصحة التطبيق كاملة.",
    },
    notes: [],
    params: [
      { name: "serverName", where: "path", type: "string", required: true, def: "—", desc: { en: "Registered backend name.", ar: "اسم السيرفر الخلفي المسجل." } },
    ],
    fields: [
      { name: "data.name", type: "string", desc: { en: "Backend name.", ar: "اسم السيرفر الخلفي." } },
      { name: "data.health", type: "enum", desc: { en: "UNKNOWN, ONLINE, OFFLINE or STALE.", ar: "UNKNOWN أو ONLINE أو OFFLINE أو STALE." } },
      { name: "data.pingMs", type: "integer?", desc: { en: "Last ping, or null.", ar: "آخر ping، أو null." } },
      { name: "data.checkedAt", type: "timestamp?", desc: { en: "Last check, or null.", ar: "آخر فحص، أو null." } },
    ],
    responses: [
      { status: 200, body: lobby },
      { status: 404, body: notFound },
      { status: 401, body: unauthorized },
    ],
  },
  {
    id: "health-live",
    group: "health",
    platforms: ["paper", "velocity"],
    path: "/health/live",
    examplePath: "/health/live",
    auth: false,
    summary: {
      en: "Liveness probe. No authentication.",
      ar: "فحص الحياة. بلا مصادقة.",
    },
    desc: {
      en: "Answers as soon as the HTTP listener is serving. It reveals only one field and does not prove that a snapshot exists. Use it for process supervision, not for traffic readiness.",
      ar: "يستجيب بمجرد أن يبدأ مستمع HTTP بالعمل. لا يكشف سوى حقل واحد، ولا يثبت وجود لقطة. استخدمه لمراقبة العملية، لا لجهوزية الحركة.",
    },
    notes: [],
    params: [],
    fields: [{ name: "status", type: "ok", desc: { en: "Constant when the listener is alive.", ar: "قيمة ثابتة عندما يكون المستمع حيًا." } }],
    responses: [{ status: 200, body: healthLive }],
  },
  {
    id: "health-ready",
    group: "health",
    platforms: ["paper", "velocity"],
    path: "/health/ready",
    examplePath: "/health/ready",
    auth: false,
    summary: {
      en: "Snapshot readiness probe. No authentication.",
      ar: "فحص جهوزية اللقطة. بلا مصادقة.",
    },
    desc: {
      en: "Returns ready only after the first immutable snapshot exists. Before that it returns 503 with not_ready. The probe is unauthenticated and intentionally minimal.",
      ar: "يعيد ready فقط بعد وجود أول لقطة غير قابلة للتغيير. قبل ذلك يعيد 503 مع not_ready. الفحص بلا مصادقة ومحدود عمدًا.",
    },
    notes: [],
    params: [],
    fields: [{ name: "status", type: "ready | not_ready", desc: { en: "Snapshot availability.", ar: "توفر اللقطة." } }],
    responses: [
      { status: 200, body: healthReady },
      { status: 503, body: healthNotReady },
    ],
  },
];

export const errorDocs = [
  {
    status: 400,
    code: "INVALID_REQUEST",
    en: "A query or path parameter is invalid, repeated or unknown.",
    ar: "معامل استعلام أو مسار غير صالح، أو مكرر، أو غير معروف.",
    body: invalidLimit,
  },
  {
    status: 401,
    code: "UNAUTHORIZED",
    en: "The bearer token is missing or invalid.",
    ar: "رمز Bearer مفقود أو غير صالح.",
    body: unauthorized,
  },
  {
    status: 404,
    code: "NOT_FOUND",
    en: "The route, player UUID or backend name does not exist.",
    ar: "المسار أو UUID اللاعب أو اسم السيرفر الخلفي غير موجود.",
    body: notFound,
  },
  {
    status: 405,
    code: "METHOD_NOT_ALLOWED",
    en: "The method is not GET. The response carries Allow: GET.",
    ar: "الطريقة ليست GET. تحمل الاستجابة الترويسة Allow: GET.",
    body: error("METHOD_NOT_ALLOWED", "Only GET is allowed."),
  },
  {
    status: 413,
    code: "REQUEST_TOO_LARGE",
    en: "The request target, headers or body exceeds the accepted limit.",
    ar: "هدف الطلب أو ترويساته أو جسمه يتجاوز الحد المقبول.",
    body: error("REQUEST_TOO_LARGE", "Request limits exceeded."),
  },
  {
    status: 429,
    code: "RATE_LIMITED",
    en: "The authenticated rate limit is exhausted. Retry-After: 1.",
    ar: "استُهلك حد المعدل بعد المصادقة. Retry-After: 1.",
    body: error("RATE_LIMITED", "Request rate limit exceeded."),
  },
  {
    status: 500,
    code: "INTERNAL_ERROR",
    en: "An unexpected internal error. Details are not disclosed.",
    ar: "خطأ داخلي غير متوقع. لا تُكشف التفاصيل.",
    body: error("INTERNAL_ERROR", "An internal error occurred."),
  },
  {
    status: 503,
    code: "NOT_READY",
    en: "The first snapshot is not available yet.",
    ar: "أول لقطة غير متاحة بعد.",
    body: notReady,
  },
];

export { meta, envelope };
