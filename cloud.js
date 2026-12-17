/* Sadara Studio — DEMO cloud layer.
   A static stand-in for the real public/cloud.js: no Supabase, no network, no auth, no session checks.
   Every screen reads from the sample data below, and "generation" is simulated in the browser so the
   studio can be clicked through on a phone without a backend. Nothing here is production data. */
(function () {
  var SB_URL = 'https://fraobbflchzcpeidxutx.supabase.co';
  var BASE = (function () {
    try { return new URL('.', document.currentScript.src).pathname; } catch (e) { return '/'; }
  })();
  var IMG = BASE + 'img/';
  var UID = 'demo-0000-0000-0000-000000000001';
  var NOW = Date.now();
  function ago(h) { return new Date(NOW - h * 3600000).toISOString(); }
  function daysAgo(d, h) { return new Date(NOW - d * 86400000 - (h || 0) * 3600000).toISOString(); }

  /* ---------- sample data ---------- */
  var db = {
    profiles: [{
      id: UID, email: 'noor@demo.sadara-ai.com', full_name: 'متجر نُور للأزياء',
      plan: 'pro', credits: 1240, role: 'admin', status: 'active', created_at: daysAgo(74, 5)
    }],
    products: [
      { id: 'pr1', user_id: UID, title: 'عباية سوداء مطرزة', sku: 'ABY-1042', image_url: IMG + 'product-abaya.jpg', source: 'shopify', source_id: '8801', created_at: ago(5) },
      { id: 'pr2', user_id: UID, title: 'فستان ساتان كريمي', sku: 'DRS-2210', image_url: IMG + 'product-dress.jpg', source: 'shopify', source_id: '8802', created_at: ago(27) },
      { id: 'pr3', user_id: UID, title: 'بولو بيكيه زيتي', sku: 'PLO-1207', image_url: IMG + 'product-polo.jpg', source: 'manual', source_id: null, created_at: ago(51) },
      { id: 'pr4', user_id: UID, title: 'طقم كتان بيج', sku: 'SET-4410', image_url: IMG + 'product-set.jpg', source: 'shopify', source_id: '8803', created_at: ago(76) },
      { id: 'pr5', user_id: UID, title: 'فستان مخمل عنّابي', sku: 'DRS-3315', image_url: IMG + 'product-02.jpg', source: 'salla', source_id: '8804', created_at: ago(120) },
      { id: 'pr6', user_id: UID, title: 'طقم صيفي كتان', sku: 'SET-5520', image_url: IMG + 'product-04.jpg', source: 'shopify', source_id: '8805', created_at: ago(168) }
    ],
    sessions: [
      { id: 'se1', user_id: UID, model_key: 'm2', gender: 'f', background_key: 'استوديو رمادي', pose_key: 'وقفة مسترخية', status: 'done', source: 'upload', created_at: ago(5) },
      { id: 'se2', user_id: UID, model_key: 'm7', gender: 'm', background_key: 'جدار خرساني', pose_key: 'يد على الخصر', status: 'done', source: 'upload', created_at: ago(27) },
      { id: 'se3', user_id: UID, model_key: 'm1', gender: 'f', background_key: 'استوديو داكن', pose_key: 'التفاف جانبي', status: 'done', source: 'upload', created_at: ago(51) },
      { id: 'se4', user_id: UID, model_key: 'm3', gender: 'f', background_key: 'استوديو بيج', pose_key: 'سير أمامي', status: 'done', source: 'demo', created_at: ago(76) },
      { id: 'se5', user_id: UID, model_key: 'm10', gender: 'm', background_key: 'جدار طيني', pose_key: 'كادر قريب', status: 'done', source: 'upload', created_at: ago(120) },
      { id: 'se6', user_id: UID, model_key: 'm4', gender: 'f', background_key: 'استوديو داكن', pose_key: 'جلوس', status: 'done', source: 'upload', created_at: ago(168) }
    ],
    images: [
      { id: 'im1', user_id: UID, session_id: 'se1', url: IMG + 'look-abaya.jpg', thumb_url: IMG + 'look-abaya.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(5) },
      { id: 'im2', user_id: UID, session_id: 'se1', url: IMG + 'look-08.jpg', thumb_url: IMG + 'look-08.jpg', resolution: '2K', kind: 'generated', is_public: true, created_at: ago(5.1) },
      { id: 'im3', user_id: UID, session_id: 'se2', url: IMG + 'look-polo.jpg', thumb_url: IMG + 'look-polo.jpg', resolution: '4K', kind: 'generated', is_public: false, created_at: ago(27) },
      { id: 'im4', user_id: UID, session_id: 'se3', url: IMG + 'look-05.jpg', thumb_url: IMG + 'look-05.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(51) },
      { id: 'im5', user_id: UID, session_id: 'se4', url: IMG + 'look-04.jpg', thumb_url: IMG + 'look-04.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(76) },
      { id: 'im6', user_id: UID, session_id: 'se5', url: IMG + 'look-03.jpg', thumb_url: IMG + 'look-03.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(120) },
      { id: 'im7', user_id: UID, session_id: 'se6', url: IMG + 'look-06.jpg', thumb_url: IMG + 'look-06.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(168) },
      { id: 'im8', user_id: UID, session_id: 'se2', url: IMG + 'look-02.jpg', thumb_url: IMG + 'look-02.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(28) },
      { id: 'im9', user_id: UID, session_id: 'se3', url: IMG + 'look-07.jpg', thumb_url: IMG + 'look-07.jpg', resolution: '2K', kind: 'generated', is_public: false, created_at: ago(52) },
      { id: 'im10', user_id: UID, session_id: 'se1', url: IMG + 'look-01.jpg', thumb_url: IMG + 'look-01.jpg', resolution: '4K', kind: 'generated', is_public: false, created_at: ago(5.4) }
    ],
    jobs: [
      { id: 'jb1', user_id: UID, status: 'done', stage: 'saved', stage_at: ago(5), created_at: ago(5), quality: '2K', pose: 'وقفة مسترخية', image_id: 'im1', session_id: 'se1', seen: false, cleared: false, error: null, ref_path: null },
      { id: 'jb2', user_id: UID, status: 'done', stage: 'saved', stage_at: ago(27), created_at: ago(27), quality: '4K', pose: 'يد على الخصر', image_id: 'im3', session_id: 'se2', seen: false, cleared: false, error: null, ref_path: null },
      { id: 'jb3', user_id: UID, status: 'done', stage: 'saved', stage_at: ago(51), created_at: ago(51), quality: '2K', pose: 'التفاف جانبي', image_id: 'im4', session_id: 'se3', seen: true, cleared: false, error: null, ref_path: null },
      { id: 'jb4', user_id: UID, status: 'done', stage: 'saved', stage_at: ago(76), created_at: ago(76), quality: '2K', pose: 'سير أمامي', image_id: 'im5', session_id: 'se4', seen: true, cleared: false, error: null, ref_path: null }
    ],
    credit_ledger: []
  };

  // credit history: two monthly renewals, the images that were made, one bonus and one refund
  (function () {
    var rows = [
      { delta: 1500, reason: 'monthly', at: daysAgo(3, 2) },
      { delta: -30, reason: 'image', at: ago(5) },
      { delta: -30, reason: 'image', at: ago(5.1) },
      { delta: -60, reason: 'image', at: ago(5.4) },
      { delta: -30, reason: 'image', at: ago(27) },
      { delta: -30, reason: 'image', at: ago(27.2) },
      { delta: -30, reason: 'image', at: ago(51) },
      { delta: -30, reason: 'image', at: ago(51.3) },
      { delta: -30, reason: 'image', at: ago(52) },
      { delta: 200, reason: 'bonus', at: daysAgo(20, 6) },
      { delta: -30, reason: 'image', at: ago(76) },
      { delta: -30, reason: 'image', at: ago(76.2) },
      { delta: -30, reason: 'image', at: ago(77) },
      { delta: -30, reason: 'image', at: ago(120) },
      { delta: -30, reason: 'image', at: ago(120.4) },
      { delta: 30, reason: 'refund', at: ago(121) },
      { delta: -30, reason: 'image', at: ago(168) },
      { delta: -30, reason: 'image', at: ago(168.3) },
      { delta: 1500, reason: 'monthly', at: daysAgo(33, 2) },
      { delta: -60, reason: 'image', at: ago(400) },
      { delta: -30, reason: 'image', at: ago(401) },
      { delta: -30, reason: 'image', at: ago(402) },
      { delta: -30, reason: 'image', at: ago(430) },
      { delta: 1500, reason: 'monthly', at: daysAgo(63, 2) },
      { delta: 150, reason: 'signup', at: daysAgo(74, 5) }
    ];
    db.credit_ledger = rows.map(function (r, i) {
      return { id: 'cl' + (rows.length - i), user_id: UID, delta: r.delta, reason: r.reason, created_at: r.at };
    }).sort(function (a, b) { return String(b.created_at).localeCompare(String(a.created_at)); });
  })();

  /* ---------- tiny query builder over the sample tables ---------- */
  var seq = 1000;
  function nextId(p) { seq += 1; return p + seq; }

  function match(row, f) {
    var op = f[0], col = f[1], val = f[2];
    var v = row[col];
    if (op === 'eq') return v === val;
    if (op === 'neq') return v !== val;
    if (op === 'gt') return v > val;
    if (op === 'gte') return v >= val;
    if (op === 'lt') return v < val;
    if (op === 'lte') return v <= val;
    if (op === 'in') return (val || []).indexOf(v) > -1;
    if (op === 'not') {
      var nop = f[2], nval = f[3];
      if (nop === 'is' && nval === null) return v !== null && v !== undefined;
      if (nop === 'eq') return v !== nval;
      return true;
    }
    return true;
  }

  function table(name) {
    if (!db[name]) db[name] = [];
    var st = { action: 'select', cols: '*', filters: [], order: null, limit: null, range: null, single: 0, head: false, count: null, payload: null };
    function filter(op) { return function (c, v) { st.filters.push([op, c, v]); return api; }; }
    var api = {
      select: function (cols, opts) {
        st.cols = cols || '*';
        if (opts) { st.count = opts.count || null; st.head = !!opts.head; }
        return api;
      },
      eq: filter('eq'), neq: filter('neq'), gt: filter('gt'), gte: filter('gte'), lt: filter('lt'), lte: filter('lte'),
      in: function (c, v) { st.filters.push(['in', c, v]); return api; },
      not: function (c, op, v) { st.filters.push(['not', c, op, v]); return api; },
      order: function (c, o) { st.order = [c, !o || o.ascending !== false]; return api; },
      limit: function (n) { st.limit = n; return api; },
      range: function (a, b) { st.range = [a, b]; return api; },
      maybeSingle: function () { st.single = 1; return api; },
      single: function () { st.single = 2; return api; },
      insert: function (rows) { st.action = 'insert'; st.payload = rows; return api; },
      update: function (patch) { st.action = 'update'; st.payload = patch; return api; },
      delete: function () { st.action = 'delete'; return api; },
      then: function (ok, err) { return exec().then(ok, err); },
      catch: function (err) { return exec().catch(err); }
    };

    function exec() {
      var rows = db[name];
      var hit = rows.filter(function (r) { return st.filters.every(function (f) { return match(r, f); }); });
      if (st.action === 'insert') {
        var list = Array.isArray(st.payload) ? st.payload : [st.payload];
        var made = list.map(function (r) {
          var row = Object.assign({ id: nextId(name.slice(0, 2)), created_at: new Date().toISOString() }, r);
          rows.push(row);
          return row;
        });
        var out = Array.isArray(st.payload) ? made : made[0];
        return Promise.resolve({ data: st.single ? made[0] : out, error: null, count: null });
      }
      if (st.action === 'update') {
        hit.forEach(function (r) { Object.assign(r, st.payload); });
        return Promise.resolve({ data: null, error: null, count: hit.length });
      }
      if (st.action === 'delete') {
        hit.forEach(function (r) { var i = rows.indexOf(r); if (i > -1) rows.splice(i, 1); });
        return Promise.resolve({ data: null, error: null, count: hit.length });
      }
      var total = hit.length;
      var list2 = hit.slice();
      if (st.order) {
        var c = st.order[0], asc = st.order[1];
        list2.sort(function (a, b) {
          var x = a[c], y = b[c];
          if (x === y) return 0;
          var r = (x === null || x === undefined) ? -1 : (y === null || y === undefined) ? 1 : (x < y ? -1 : 1);
          return asc ? r : -r;
        });
      }
      if (st.range) list2 = list2.slice(st.range[0], st.range[1] + 1);
      else if (st.limit !== null) list2 = list2.slice(0, st.limit);
      if (st.head) return Promise.resolve({ data: null, error: null, count: st.count ? total : null });
      if (st.single) return Promise.resolve({ data: list2[0] || null, error: null, count: null });
      return Promise.resolve({ data: list2, error: null, count: st.count ? total : null });
    }
    return api;
  }

  /* ---------- admin sample data ---------- */
  var adminUsers = [
    { id: UID, email: 'noor@demo.sadara-ai.com', full_name: 'متجر نُور للأزياء', plan: 'pro', credits: 1240, role: 'admin', status: 'active', created_at: daysAgo(74, 5) },
    { id: 'u2', email: 'sara@abaya-house.sa', full_name: 'بيت العباية', plan: 'pro', credits: 860, role: 'user', status: 'active', created_at: daysAgo(12, 3) },
    { id: 'u3', email: 'ops@threads.ae', full_name: 'Threads UAE', plan: 'business', credits: 4200, role: 'user', status: 'active', created_at: daysAgo(31, 8) },
    { id: 'u4', email: 'hello@kids-wardrobe.com', full_name: 'خزانة الأطفال', plan: 'free', credits: 90, role: 'user', status: 'active', created_at: daysAgo(4, 1) },
    { id: 'u5', email: 'buyer@ramadan-sets.eg', full_name: 'أطقم رمضان', plan: 'pro', credits: 310, role: 'user', status: 'active', created_at: daysAgo(9, 6) },
    { id: 'u6', email: 'studio@men-style.qa', full_name: 'Men Style Qatar', plan: 'free', credits: 0, role: 'user', status: 'suspended', created_at: daysAgo(46, 2) },
    { id: 'u7', email: 'khadija@atelier.kw', full_name: 'أتيليه خديجة', plan: 'pro', credits: 640, role: 'user', status: 'active', created_at: daysAgo(21, 9) },
    { id: 'u8', email: 'test@demo.sadara-ai.com', full_name: 'حساب تجربة', plan: 'free', credits: 150, role: 'user', status: 'active', created_at: daysAgo(2, 4) }
  ];
  var adminSessions = [
    { email: 'sara@abaya-house.sa', gender: 'f', source: 'upload', created_at: ago(2), status: 'done', credits_spent: 60 },
    { email: 'ops@threads.ae', gender: 'f', source: 'upload', created_at: ago(4), status: 'done', credits_spent: 120 },
    { email: 'noor@demo.sadara-ai.com', gender: 'f', source: 'upload', created_at: ago(5), status: 'done', credits_spent: 30 },
    { email: 'hello@kids-wardrobe.com', gender: 'm', source: 'demo', created_at: ago(9), status: 'done', credits_spent: 0 },
    { email: 'buyer@ramadan-sets.eg', gender: 'f', source: 'upload', created_at: ago(13), status: 'processing', credits_spent: 0 },
    { email: 'khadija@atelier.kw', gender: 'f', source: 'upload', created_at: ago(20), status: 'failed', credits_spent: 0 },
    { email: 'ops@threads.ae', gender: 'm', source: 'upload', created_at: ago(27), status: 'done', credits_spent: 60 }
  ];
  var adminStats = {
    users: 48, users_7d: 6, sessions: 612, sessions_7d: 71, images: 1840, products: 96,
    credits_spent: 32400, credits_outstanding: 12500, orders: 0, revenue_paid: 0,
    settings: { generation_model: 'google/gemini-nano-banana-3', trial_credits: '150' },
    recent_users: adminUsers.slice(0, 4),
    recent_sessions: adminSessions,
    recent_orders: []
  };

  function rpc(name, args) {
    var p = db.profiles[0];
    switch (name) {
      case 'is_admin': return Promise.resolve({ data: true, error: null });
      case 'admin_stats': return Promise.resolve({ data: adminStats, error: null });
      case 'admin_list_users': return Promise.resolve({ data: adminUsers, error: null });
      case 'admin_audit_list': return Promise.resolve({ data: [], error: null });
      case 'admin_set_plan': case 'admin_add_credits': case 'admin_set_status': case 'admin_set_setting':
        return Promise.resolve({ data: null, error: null });
      case 'mark_jobs_seen':
        db.jobs.forEach(function (j) { j.seen = true; });
        return Promise.resolve({ data: null, error: null });
      case 'clear_my_notifications':
        db.jobs.forEach(function (j) { j.cleared = true; });
        return Promise.resolve({ data: null, error: null });
      case 'dismiss_job':
        db.jobs.forEach(function (j) { if (j.id === (args && (args.p_id || args.id))) j.cleared = true; });
        return Promise.resolve({ data: null, error: null });
      case 'set_image_public':
        db.images.forEach(function (im) { if (im.id === (args && args.p_image)) im.is_public = !!(args && args.p_public); });
        return Promise.resolve({ data: null, error: null });
      case 'set_my_name':
        if (args && args.p_name) p.full_name = String(args.p_name);
        return Promise.resolve({ data: null, error: null });
      case 'my_sessions': return Promise.resolve({ data: [], error: null });
      case 'revoke_my_session': return Promise.resolve({ data: null, error: null });
      case 'claim_demo': case 'log_demo': return Promise.resolve({ data: null, error: null });
      default: return Promise.resolve({ data: null, error: null });
    }
  }

  /* ---------- simulated generation ---------- */
  var LOOKS = ['look-abaya.jpg', 'look-01.jpg', 'look-02.jpg', 'look-04.jpg', 'look-05.jpg', 'look-08.jpg', 'look-07.jpg', 'look-06.jpg'];
  var lookAt = 0;

  function startJob(body) {
    var session = db.sessions.filter(function (s) { return s.id === body.session_id; })[0];
    var job = {
      id: nextId('jb'), user_id: UID, status: 'queued', stage: 'queued', stage_at: new Date().toISOString(),
      created_at: new Date().toISOString(), quality: body.quality || '2K', pose: (session && session.pose_key) || 'وقفة مسترخية',
      image_id: null, session_id: body.session_id || null, seen: false, cleared: false, error: null, ref_path: body.ref_path || null
    };
    db.jobs.push(job);
    var cost = String(body.quality || '').toUpperCase() === '4K' ? 60 : 30;
    var prof = db.profiles[0];
    prof.credits = Math.max(0, Number(prof.credits || 0) - cost);
    db.credit_ledger.unshift({ id: nextId('cl'), user_id: UID, delta: -cost, reason: 'image', created_at: new Date().toISOString() });
    var steps = [['sent', 900], ['downloading', 2400], ['thumbnail', 3600], ['saved', 4300]];
    steps.forEach(function (s) {
      setTimeout(function () {
        job.stage = s[0];
        job.stage_at = new Date().toISOString();
        if (s[0] === 'saved') {
          var file = LOOKS[lookAt % LOOKS.length];
          lookAt += 1;
          var img = {
            id: nextId('im'), user_id: UID, session_id: job.session_id, url: IMG + file, thumb_url: IMG + file,
            resolution: job.quality, kind: 'generated', is_public: false, created_at: new Date().toISOString()
          };
          db.images.unshift(img);
          job.status = 'done';
          job.image_id = img.id;
          if (session) session.status = 'done';
        }
      }, s[1]);
    });
    return job;
  }

  /* ---------- fetch stand-in: the edge functions and the auth settings ---------- */
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var body = {};
    try { body = init && init.body ? JSON.parse(init.body) : {}; } catch (e) { body = {}; }
    function reply(obj) {
      return Promise.resolve(new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    }
    if (url.indexOf(SB_URL) === 0 || url.indexOf('/functions/v1/') > -1) {
      if (url.indexOf('/auth/v1/settings') > -1) return reply({ external: { google: false } });
      if (url.indexOf('/functions/v1/generate') > -1) {
        if (body && body.retry_job) {
          var old = db.jobs.filter(function (j) { return j.id === body.retry_job; })[0];
          return reply({ ok: true, job_id: old ? old.id : startJob({ session_id: null }).id, credits_left: db.profiles[0].credits });
        }
        if (body && body.action === 'config') return reply({ ok: true, ratios: ['3:4', '1:1', '4:5', '16:9'], qualities: ['HD', '2K', '4K'] });
        var job = startJob(body);
        return reply({ ok: true, job_id: job.id, credits_left: db.profiles[0].credits });
      }
      if (url.indexOf('/functions/v1/admin-openrouter') > -1) {
        return reply({ ok: true, account: { total: 200, used: 187.4, remaining: 12.6 }, key: { limit: null, used: 0, remaining: null } });
      }
      return reply({ ok: false, reason: 'demo' });
    }
    return realFetch ? realFetch(input, init) : Promise.reject(new Error('offline'));
  };

  /* ---------- storage ---------- */
  function signOne(path) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || path.charAt(0) === '/') return path;
    return IMG + String(path).split('/').pop();
  }
  var storage = {
    from: function () {
      return {
        upload: function (path) { return Promise.resolve({ data: { path: path }, error: null }); },
        createSignedUrl: function (path) { return Promise.resolve({ data: { signedUrl: signOne(path) }, error: null }); },
        createSignedUrls: function (paths) {
          return Promise.resolve({ data: (paths || []).map(function (p) { return { path: p, signedUrl: signOne(p), error: null }; }), error: null });
        },
        getPublicUrl: function (path) { return { data: { publicUrl: signOne(path) } }; },
        remove: function () { return Promise.resolve({ data: null, error: null }); }
      };
    }
  };

  /* ---------- the client ---------- */
  var user = { id: UID, email: 'noor@demo.sadara-ai.com', user_metadata: { store_identity: { quality: '2K', ratio: '3:4', model: 'm2', bg: 'استوديو رمادي' } } };
  var session = { access_token: 'demo-token', expires_at: Math.floor(NOW / 1000) + 86400, user: user };
  var client = {
    from: table,
    rpc: rpc,
    storage: storage,
    functions: {
      invoke: function (name) {
        if (name === 'admin-openrouter') return Promise.resolve({ data: { ok: true, account: { total: 200, used: 187.4, remaining: 12.6 }, key: { limit: null, used: 0, remaining: null } }, error: null });
        return Promise.resolve({ data: { ok: false, reason: 'demo' }, error: null });
      }
    },
    auth: {
      getSession: function () { return Promise.resolve({ data: { session: session }, error: null }); },
      getUser: function () { return Promise.resolve({ data: { user: user }, error: null }); },
      refreshSession: function () { return Promise.resolve({ data: { session: session }, error: null }); },
      updateUser: function (patch) {
        if (patch && patch.data) user.user_metadata = Object.assign({}, user.user_metadata, patch.data);
        return Promise.resolve({ data: { user: user }, error: null });
      },
      signOut: function () { return Promise.resolve({ error: null }); },
      onAuthStateChange: function () { return { data: { subscription: { unsubscribe: function () {} } } }; }
    }
  };

  window.SadaraCloud = {
    sb: function () { return client; },
    ready: function (cb) { try { cb(); } catch (e) {} },
    captcha: function () { return Promise.resolve(undefined); },
    captchaReset: function () {},
    captchaPrepare: function () { return Promise.resolve(); }
  };

  /* ---------- the demo badge: never let this be mistaken for production ---------- */
  function badge() {
    if (document.getElementById('sd-demo-badge')) return;
    var el = document.createElement('div');
    el.id = 'sd-demo-badge';
    el.setAttribute('dir', 'rtl');
    el.setAttribute('role', 'note');
    el.innerHTML = '<i></i><span>نسخة تجريبية · بيانات وهمية</span>';
    var css = document.createElement('style');
    css.textContent = '#sd-demo-badge{position:fixed;z-index:2147483000;inset-block-end:12px;inset-inline:0;margin-inline:auto;width:fit-content;display:flex;align-items:center;gap:7px;padding:7px 12px;border-radius:999px;background:rgba(18,17,16,.88);color:#F7F4EE;font:500 11.5px/1 "IBM Plex Sans Arabic",system-ui,sans-serif;letter-spacing:0;box-shadow:0 6px 20px -8px rgba(0,0,0,.5);pointer-events:none;backdrop-filter:blur(6px)}#sd-demo-badge i{width:6px;height:6px;border-radius:50%;background:#D9642E;box-shadow:0 0 0 3px rgba(217,100,46,.22)}@media (max-width:420px){#sd-demo-badge{font-size:11px;padding:6px 10px}}';
    document.head.appendChild(css);
    document.body.appendChild(el);
  }
  if (document.body) badge();
  else document.addEventListener('DOMContentLoaded', badge);

  /* ---------- /admin is its own module, exactly as in production ---------- */
  if (/\/admin\/?$/.test(location.pathname)) {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = BASE + 'admin.css?v=demo2';
    document.head.appendChild(l);
    var s = document.createElement('script');
    s.src = BASE + 'admin.js?v=demo';
    s.defer = true;
    document.head.appendChild(s);
  }
})();
