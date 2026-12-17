// Live demo playground: one editor + sandboxed preview per topic page.
(function () {
  'use strict';
  var host = document.getElementById('playground');
  if (!host) return;
  var topic = host.getAttribute('data-topic');

  var P = {
    html: [
      { id: 'page', label: 'Semantic page', tab: 'html',
        html: '<header>\n  <h1>My Study Notes</h1>\n  <nav><a href="#intro">Intro</a> · <a href="#tags">Tags</a></nav>\n</header>\n<main>\n  <article id="intro">\n    <h2>What is HTML?</h2>\n    <p>HTML gives a page its <strong>structure</strong>.</p>\n  </article>\n  <section id="tags">\n    <h2>Tags I know</h2>\n    <ul>\n      <li>&lt;header&gt;</li>\n      <li>&lt;main&gt;</li>\n      <li>&lt;article&gt;</li>\n    </ul>\n  </section>\n</main>\n<footer><small>Edit me and watch the preview change.</small></footer>',
        css: 'body { font-family: system-ui, sans-serif; margin: 0; color: #2A1A2E; }\nheader, main, footer { padding: 1rem 1.5rem; }\nheader { background: #522B5B; color: #fff; }\nheader a { color: #F4E1E0; }\nh1, h2 { margin: .2rem 0 .5rem; }\nfooter { background: #F4E1E0; }',
        js: '// This example is only HTML and CSS.\nconsole.log("Page loaded");' },
      { id: 'form', label: 'Accessible form', tab: 'html',
        html: '<form id="f">\n  <label for="n">Name</label>\n  <input id="n" name="name" autocomplete="name" required>\n\n  <label for="e">Email</label>\n  <input id="e" name="email" type="email" autocomplete="email" required>\n\n  <label for="t">Topic</label>\n  <select id="t" name="topic">\n    <option>HTML</option>\n    <option>CSS</option>\n    <option>JavaScript</option>\n  </select>\n\n  <label><input type="checkbox" name="agree" required> I agree to be contacted</label>\n  <button>Send</button>\n</form>',
        css: 'body { font-family: system-ui, sans-serif; padding: 1.5rem; color: #2A1A2E; }\nform { display: grid; gap: .5rem; max-width: 320px; }\nlabel { font-weight: 600; }\ninput:not([type=checkbox]), select { padding: .5rem; border: 1px solid #cdb9bd; border-radius: 8px; }\nbutton { background: #522B5B; color: #fff; border: 0; padding: .6rem; border-radius: 8px; cursor: pointer; }',
        js: 'document.getElementById("f").addEventListener("submit", function (e) {\n  e.preventDefault();\n  var data = Object.fromEntries(new FormData(e.target));\n  console.log("Submitted:", data);\n});' }
    ],
    css: [
      { id: 'flex', label: 'Flexbox layout', tab: 'css',
        html: '<div class="row">\n  <div class="box">One</div>\n  <div class="box">Two</div>\n  <div class="box">Three</div>\n  <div class="box">Four</div>\n</div>',
        css: 'body { font-family: system-ui, sans-serif; padding: 1.5rem; background: #FCF8F7; }\n.row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  justify-content: center; /* try space-between */\n  align-items: center;\n}\n.box { flex: 1 1 120px; padding: 2rem 1rem; text-align: center; color: #fff; background: #522B5B; border-radius: 12px; }\n.box:nth-child(even) { background: #854F6C; }',
        js: '// Pure CSS example\nconsole.log("Flexbox demo");' },
      { id: 'anim', label: 'Hover & animation', tab: 'css',
        html: '<div class="stage">\n  <div class="orb"></div>\n  <p>Hover the orb</p>\n</div>',
        css: 'body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #1F0F25; font-family: system-ui, sans-serif; color: #DFB6B2; }\n.stage { text-align: center; }\n.orb { width: 90px; height: 90px; margin: 0 auto 1rem; border-radius: 50%; background: linear-gradient(135deg, #DFB6B2, #854F6C); animation: float 2.4s ease-in-out infinite; transition: transform .3s; }\n.orb:hover { transform: scale(1.3); }\n@keyframes float { 50% { translate: 0 -22px; } }',
        js: '// Try changing the animation duration in the CSS tab.\nconsole.log("Animation running");' },
      { id: 'box', label: 'Box model', tab: 'css',
        html: '<div class="demo">Content</div>',
        css: 'body { font-family: system-ui, sans-serif; background: #F4E1E0; padding: 1rem; }\n.demo {\n  width: 200px;          /* content width */\n  padding: 24px;         /* space inside the border */\n  border: 6px solid #522B5B;\n  margin: 32px;          /* space outside the border */\n  background: #fff;\n  text-align: center;\n}',
        js: 'var d = document.querySelector(".demo");\nvar r = d.getBoundingClientRect();\nconsole.log("Rendered width incl. padding + border:", r.width);' }
    ],
    js: [
      { id: 'counter', label: 'Click counter', tab: 'js',
        html: '<main>\n  <h2>Counter</h2>\n  <p class="n" id="n">0</p>\n  <button id="plus">+1</button>\n  <button id="reset">Reset</button>\n</main>',
        css: 'body { font-family: system-ui, sans-serif; text-align: center; padding: 2rem; }\n.n { font-size: 3rem; margin: .5rem 0; color: #522B5B; }\nbutton { background: #522B5B; color: #fff; border: 0; border-radius: 8px; padding: .6rem 1.2rem; cursor: pointer; margin: 0 .25rem; }',
        js: 'let count = 0;\nconst out = document.getElementById("n");\n\ndocument.getElementById("plus").addEventListener("click", () => {\n  count++;\n  out.textContent = count;\n  console.log("count is", count);\n});\ndocument.getElementById("reset").addEventListener("click", () => {\n  count = 0;\n  out.textContent = count;\n});' },
      { id: 'todo', label: 'To-do list', tab: 'js',
        html: '<main>\n  <h2>My tasks</h2>\n  <form id="f"><input id="t" placeholder="Add a task" required><button>Add</button></form>\n  <ul id="list"></ul>\n  <small id="count"></small>\n</main>',
        css: 'body { font-family: system-ui, sans-serif; background: #FCF8F7; margin: 0; padding: 2rem; }\nmain { max-width: 380px; margin: auto; }\nh2 { color: #522B5B; }\nform { display: flex; gap: .5rem; }\ninput { flex: 1; padding: .6rem; border: 1px solid #cdb9bd; border-radius: 8px; }\nbutton { background: #522B5B; color: #fff; border: 0; border-radius: 8px; padding: 0 1rem; cursor: pointer; }\nul { list-style: none; padding: 0; }\nli { background: #fff; border: 1px solid #EADAD8; border-radius: 8px; padding: .6rem .8rem; margin-top: .5rem; cursor: pointer; }\nli.done { text-decoration: line-through; opacity: .5; }',
        js: 'const list = document.getElementById("list");\nconst count = document.getElementById("count");\n\nfunction update() {\n  const left = list.querySelectorAll("li:not(.done)").length;\n  count.textContent = left + " task(s) left";\n}\n\ndocument.getElementById("f").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const li = document.createElement("li");\n  li.textContent = document.getElementById("t").value; // textContent is safe\n  li.addEventListener("click", () => { li.classList.toggle("done"); update(); });\n  list.appendChild(li);\n  e.target.reset();\n  update();\n  console.log("Added:", li.textContent);\n});\nupdate();' },
      { id: 'calc', label: 'Tip calculator', tab: 'js',
        html: '<main>\n  <h2>Tip calculator</h2>\n  <label>Bill <input id="bill" type="number" value="50" min="0"></label>\n  <label>Tip % <input id="pct" type="range" min="0" max="30" value="15"><b id="pv">15%</b></label>\n  <p class="out">Total: <b id="total">$57.50</b></p>\n</main>',
        css: 'body { font-family: system-ui, sans-serif; background: #FCF8F7; margin: 0; padding: 2rem; }\nmain { max-width: 340px; margin: auto; background: #fff; padding: 1.5rem; border-radius: 14px; box-shadow: 0 10px 28px rgba(82,43,91,.15); }\nh2 { color: #522B5B; margin-top: 0; }\nlabel { display: flex; align-items: center; gap: .6rem; margin: .8rem 0; }\ninput[type=number] { width: 90px; padding: .4rem; }\n.out { font-size: 1.3rem; }',
        js: 'const bill = document.getElementById("bill");\nconst pct = document.getElementById("pct");\n\nfunction calc() {\n  const total = (Number(bill.value) || 0) * (1 + pct.value / 100);\n  document.getElementById("pv").textContent = pct.value + "%";\n  document.getElementById("total").textContent = "$" + total.toFixed(2);\n}\nbill.addEventListener("input", calc);\npct.addEventListener("input", calc);\ncalc();' }
    ],
    bs: [
      { id: 'cards', label: 'Grid & cards', tab: 'html',
        html: '<div class="container py-4">\n  <h2 class="mb-3">Responsive cards</h2>\n  <div class="row g-3">\n    <div class="col-12 col-md-6 col-lg-4">\n      <div class="card h-100"><div class="card-body">\n        <h5 class="card-title">HTML</h5>\n        <p class="card-text">Structure of the page.</p>\n        <a href="#" class="btn btn-primary">Open</a>\n      </div></div>\n    </div>\n    <div class="col-12 col-md-6 col-lg-4">\n      <div class="card h-100"><div class="card-body">\n        <h5 class="card-title">CSS</h5>\n        <p class="card-text">Style and layout.</p>\n        <a href="#" class="btn btn-primary">Open</a>\n      </div></div>\n    </div>\n    <div class="col-12 col-md-6 col-lg-4">\n      <div class="card h-100"><div class="card-body">\n        <h5 class="card-title">JavaScript</h5>\n        <p class="card-text">Behaviour.</p>\n        <a href="#" class="btn btn-primary">Open</a>\n      </div></div>\n    </div>\n  </div>\n</div>',
        css: '/* Bootstrap 5 is already loaded. Add your own overrides here. */\nbody { background: #FCF8F7; }\n.card { border-color: #EADAD8; }',
        js: '// Resize the preview with the device buttons to see the grid respond.\nconsole.log("Cards ready");' },
      { id: 'modal', label: 'Alert & modal', tab: 'html',
        html: '<div class="container py-4">\n  <div class="alert alert-success alert-dismissible fade show" role="alert">\n    Saved successfully!\n    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>\n  </div>\n\n  <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#m">Open modal</button>\n\n  <div class="modal fade" id="m" tabindex="-1" aria-labelledby="mt" aria-hidden="true">\n    <div class="modal-dialog"><div class="modal-content">\n      <div class="modal-header"><h5 class="modal-title" id="mt">Hello</h5>\n        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>\n      <div class="modal-body">This modal is powered by Bootstrap\'s JavaScript bundle.</div>\n      <div class="modal-footer"><button class="btn btn-secondary" data-bs-dismiss="modal">Close</button></div>\n    </div></div>\n  </div>\n</div>',
        css: 'body { background: #FCF8F7; }',
        js: 'document.getElementById("m").addEventListener("shown.bs.modal", function () {\n  console.log("Modal opened");\n});' },
      { id: 'nav', label: 'Navbar & dropdown', tab: 'html',
        html: '<nav class="navbar navbar-expand-md navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">Brand</a>\n    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>\n    <div class="collapse navbar-collapse" id="nv">\n      <ul class="navbar-nav ms-auto">\n        <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>\n        <li class="nav-item dropdown">\n          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Topics</a>\n          <ul class="dropdown-menu">\n            <li><a class="dropdown-item" href="#">HTML</a></li>\n            <li><a class="dropdown-item" href="#">CSS</a></li>\n          </ul>\n        </li>\n      </ul>\n    </div>\n  </div>\n</nav>\n<div class="container py-4"><p class="text-muted">Shrink the preview to mobile width to see the collapsed menu.</p></div>',
        css: '/* Add custom styles here */',
        js: 'console.log("Navbar ready");' }
    ],
    fullstack: [
      { id: 'guestbook', label: 'Front end + API + database', tab: 'js',
        html: '<main>\n  <h2>Guestbook</h2>\n  <form id="f">\n    <input id="name" placeholder="Your name">\n    <input id="msg" placeholder="Message">\n    <button>Post</button>\n  </form>\n  <p id="err" role="alert"></p>\n  <ul id="list"></ul>\n</main>',
        css: 'body { font-family: system-ui, sans-serif; background: #FCF8F7; padding: 1.5rem; }\nmain { max-width: 420px; margin: auto; }\nh2 { color: #522B5B; }\nform { display: flex; gap: .4rem; flex-wrap: wrap; }\ninput { flex: 1 1 120px; padding: .5rem; border: 1px solid #cdb9bd; border-radius: 8px; }\nbutton { background: #522B5B; color: #fff; border: 0; border-radius: 8px; padding: .5rem 1rem; cursor: pointer; }\n#err { color: #b3463f; min-height: 1.2em; }\nli { background: #fff; border: 1px solid #EADAD8; border-radius: 8px; padding: .5rem .8rem; margin-top: .4rem; list-style: none; }',
        js: '/* ===== DATABASE (in memory) ===== */\nconst db = { messages: [{ id: 1, name: "Suhana", text: "Welcome!" }] };\n\n/* ===== BACK END (pretend server) ===== */\nfunction server(method, path, body) {\n  return new Promise((resolve) => {\n    setTimeout(() => {            // simulate network delay\n      console.log("Back end received", method, path);\n      if (method === "GET" && path === "/messages") {\n        return resolve({ status: 200, data: db.messages });\n      }\n      if (method === "POST" && path === "/messages") {\n        // Server-side validation: never trust the browser\n        if (!body.name || !body.text) {\n          return resolve({ status: 400, data: { error: "Name and message are required." } });\n        }\n        const row = { id: db.messages.length + 1, name: body.name.trim(), text: body.text.trim() };\n        db.messages.push(row);                       // INSERT\n        console.log("Database: INSERT row", row.id);\n        return resolve({ status: 201, data: row });\n      }\n      resolve({ status: 404, data: { error: "Not found" } });\n    }, 400);\n  });\n}\n\n/* ===== FRONT END ===== */\nconst list = document.getElementById("list");\nconst err = document.getElementById("err");\n\nasync function load() {\n  console.log("Front end: GET /messages");\n  const res = await server("GET", "/messages");\n  list.textContent = "";\n  res.data.forEach((m) => {\n    const li = document.createElement("li");\n    li.textContent = m.name + ": " + m.text;\n    list.appendChild(li);\n  });\n}\n\ndocument.getElementById("f").addEventListener("submit", async (e) => {\n  e.preventDefault();\n  err.textContent = "";\n  console.log("Front end: POST /messages");\n  const res = await server("POST", "/messages", {\n    name: document.getElementById("name").value,\n    text: document.getElementById("msg").value\n  });\n  if (res.status !== 201) { err.textContent = res.data.error; console.log("Response", res.status); return; }\n  e.target.reset();\n  load();\n});\nload();' },
      { id: 'auth', label: 'Login check (status codes)', tab: 'js',
        html: '<main>\n  <h2>Sign in</h2>\n  <form id="f">\n    <input id="u" placeholder="Username (try: suhana)">\n    <input id="p" type="password" placeholder="Password (try: web123)">\n    <button>Log in</button>\n  </form>\n  <p id="out" role="status"></p>\n</main>',
        css: 'body { font-family: system-ui, sans-serif; background: #FCF8F7; padding: 1.5rem; }\nmain { max-width: 340px; margin: auto; }\nh2 { color: #522B5B; }\nform { display: grid; gap: .5rem; }\ninput { padding: .55rem; border: 1px solid #cdb9bd; border-radius: 8px; }\nbutton { background: #522B5B; color: #fff; border: 0; border-radius: 8px; padding: .6rem; cursor: pointer; }\n#out { font-weight: 600; }\n.ok { color: #2e9e6b; } .bad { color: #b3463f; }',
        js: '/* DATABASE: users table (a real app stores a password HASH, never plain text) */\nconst users = [{ username: "suhana", password: "web123" }];\n\n/* BACK END: POST /login */\nfunction login(body) {\n  return new Promise((resolve) => setTimeout(() => {\n    const user = users.find((u) => u.username === body.username);\n    if (!body.username || !body.password) return resolve({ status: 400, message: "Missing fields" });\n    if (!user || user.password !== body.password) return resolve({ status: 401, message: "Invalid credentials" });\n    resolve({ status: 200, message: "Welcome back, " + user.username + "!" });\n  }, 300));\n}\n\n/* FRONT END */\nconst out = document.getElementById("out");\ndocument.getElementById("f").addEventListener("submit", async (e) => {\n  e.preventDefault();\n  console.log("POST /login");\n  const res = await login({ username: document.getElementById("u").value, password: document.getElementById("p").value });\n  console.log("Status:", res.status);\n  out.textContent = res.status + " – " + res.message;\n  out.className = res.status === 200 ? "ok" : "bad";\n});' }
    ]
  };


  var EXPLAIN = {
    page: { what: 'Semantic HTML: choosing elements for what the content means, not just how it looks.',
      how: ['The <header> holds the title and navigation, <main> holds the primary content, and <footer> closes the page.', 'Inside <main>, an <article> and a <section> group related content so screen readers and search engines can understand it.', 'The browser reads the tags from top to bottom and builds a tree of elements (the DOM). The CSS tab only adds colour and spacing.'] },
    form: { what: 'An accessible form that the browser validates before anything is sent.',
      how: ['Each <label for="..."> matches an input id, so clicking the label focuses the field and screen readers announce it.', 'type="email" and the required attribute make the browser check the data before the form can be submitted.', 'autocomplete lets the browser offer saved details. The JavaScript tab stops the page reloading and logs the submitted data with FormData.'] },
    flex: { what: 'Flexbox: laying items out along one axis and letting them share space.',
      how: ['display: flex on .row turns the boxes into flex items arranged in a row.', 'flex-wrap lets items move to a new line when there is no room, and gap adds even spacing.', 'flex: 1 1 120px lets each box grow and shrink from a base width of 120px. Change justify-content to space-between to see the alignment change.'] },
    anim: { what: 'CSS animation and transitions with no JavaScript.',
      how: ['@keyframes float describes the movement: at the 50% mark the orb is shifted up by 22px.', 'The animation property runs it for 2.4 seconds, easing in and out, forever.', 'The :hover rule scales the orb, and transition makes that change smooth instead of instant.'] },
    box: { what: 'The CSS box model: content, padding, border and margin.',
      how: ['width sets the content area to 200px, padding adds 24px inside, the border adds 6px, and margin adds 32px of space outside.', 'The element therefore takes 200 + 48 + 12 = 260px of width, before margin.', 'The JavaScript tab measures the element with getBoundingClientRect and prints the result in the console to prove it.'] },
    counter: { what: 'Events and state: JavaScript reacting to the user and updating the page.',
      how: ['The variable count stores the current value (the state).', 'addEventListener("click", ...) runs a function each time a button is pressed.', 'The function changes count and writes it to the page with textContent. Reset sets it back to zero.'] },
    todo: { what: 'Creating and changing page elements with the DOM.',
      how: ['The submit listener calls preventDefault so the page does not reload.', 'document.createElement makes a new <li>, textContent fills it safely, and appendChild adds it to the list.', 'Clicking an item toggles the done class, and update() counts the items that are not done.'] },
    calc: { what: 'Reading input, calculating and showing the result instantly.',
      how: ['The script reads the bill and the slider value, converting the bill to a number with Number().', 'It multiplies by 1 plus the tip percentage and formats the answer with toFixed(2).', 'input event listeners run the calculation again every time either control changes.'] },
    cards: { what: 'The Bootstrap grid and card component.',
      how: ['A container holds a row, and each column uses col-12 col-md-6 col-lg-4.', 'That means one column on phones, two from 768px up and three from 992px up. Use the device buttons to watch it change.', 'h-100 makes all cards the same height, and the card classes supply the border, spacing and button styling.'] },
    modal: { what: 'Bootstrap components that are controlled with HTML data attributes.',
      how: ['data-bs-toggle="modal" and data-bs-target="#m" tell Bootstrap to open the element with id m when the button is clicked.', 'data-bs-dismiss closes the alert or modal. This works because the Bootstrap JavaScript bundle is loaded.', 'The JavaScript tab listens for the shown.bs.modal event that Bootstrap fires, and logs a message.'] },
    nav: { what: 'A responsive navbar that collapses on small screens, with a dropdown.',
      how: ['navbar-expand-md shows the full menu from 768px up and collapses it below that.', 'The toggler button uses data-bs-toggle="collapse" to show and hide the menu. Switch the preview to mobile width to try it.', 'dropdown-toggle with data-bs-toggle="dropdown" opens the dropdown-menu list.'] },
    guestbook: { what: 'All three layers of a full stack app working together: front end, back end and database.',
      how: ['Front end: the form calls server("POST", "/messages", data), like a fetch request to an API.', 'Back end: the server function waits a moment, validates the data (a 400 error if a field is empty) and creates the new row.', 'Database: the db object stores the rows, and a successful insert returns 201. The front end then sends GET /messages and redraws the list. The console traces every step.'] },
    auth: { what: 'How a login request is answered with HTTP status codes.',
      how: ['The front end sends the username and password to the login function, like POST /login.', 'The back end looks the user up in the users table and replies 400 for missing fields, 401 for wrong details, or 200 on success.', 'The front end shows the status and message. A real app would store a password hash, never plain text. Try wrong and correct passwords.'] }
  };

  var presets = P[topic];
  if (!presets) return;
  var isBS = topic === 'bs';

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function btn(cls, html, label) { var b = el('button', cls); b.type = 'button'; b.innerHTML = html; if (label) b.setAttribute('aria-label', label); return b; }

  // ---- build UI ----
  var toolbar = el('div', 'pg-toolbar'); toolbar.setAttribute('role', 'toolbar');
  var chips = el('div', 'pg-presets');
  var actions = el('div', 'pg-actions');
  var widths = el('div', 'btn-group btn-group-sm'); widths.setAttribute('role', 'group'); widths.setAttribute('aria-label', 'Preview width');
  [['100%', 'fa-desktop', 'Desktop'], ['768px', 'fa-tablet-screen-button', 'Tablet'], ['375px', 'fa-mobile-screen', 'Mobile']].forEach(function (w, i) {
    var b = btn('btn btn-outline-secondary' + (i === 0 ? ' active' : ''), '<i class="fas ' + w[1] + '" aria-hidden="true"></i>', w[2]);
    b.dataset.w = w[0]; widths.appendChild(b);
  });
  var resetBtn = btn('btn btn-sm btn-outline-secondary', '<i class="fas fa-rotate-left me-1" aria-hidden="true"></i>Reset');
  var runBtn = btn('btn btn-sm btn-primary', '<i class="fas fa-play me-1" aria-hidden="true"></i>Run');
  actions.appendChild(widths); actions.appendChild(resetBtn); actions.appendChild(runBtn);
  toolbar.appendChild(chips); toolbar.appendChild(actions);

  var grid = el('div', 'pg-grid');
  var editor = el('section', 'pg-editor'); editor.setAttribute('aria-label', 'Code editor');
  var tabs = el('div', 'pg-tabs'); tabs.setAttribute('role', 'tablist');
  var ed = {};
  ['html', 'css', 'js'].forEach(function (t) {
    var b = el('button', 'pg-tab', t === 'js' ? 'JavaScript' : t.toUpperCase()); b.type = 'button'; b.dataset.tab = t; b.setAttribute('role', 'tab');
    tabs.appendChild(b);
    var ta = el('textarea', 'pg-code'); ta.spellcheck = false; ta.setAttribute('aria-label', t.toUpperCase() + ' code'); ed[t] = ta;
  });
  editor.appendChild(tabs); ['html', 'css', 'js'].forEach(function (t) { editor.appendChild(ed[t]); });

  var preview = el('section', 'pg-preview'); preview.setAttribute('aria-label', 'Live preview');
  var bar = el('div', 'pg-bar'); bar.innerHTML = '<span class="dots"><i></i><i></i><i></i></span><span class="pg-url">preview</span>';
  var status = el('span', 'pg-status', 'Live'); status.setAttribute('role', 'status'); bar.appendChild(status);
  var wrap = el('div', 'pg-frame-wrap');
  var frame = el('iframe'); frame.title = 'Live preview'; frame.setAttribute('sandbox', 'allow-scripts allow-forms'); frame.className = 'pg-frame';
  wrap.appendChild(frame);
  var cons = el('div', 'pg-console'); cons.appendChild(el('div', 'pg-console-h', 'Console'));
  var log = el('pre', 'pg-log', 'Nothing logged yet.'); log.setAttribute('aria-live', 'polite'); cons.appendChild(log);
  preview.appendChild(bar); preview.appendChild(wrap); preview.appendChild(cons);
  grid.appendChild(editor); grid.appendChild(preview);

  var note = el('p', 'pg-note');
  note.innerHTML = '<i class="fas fa-circle-info me-2" aria-hidden="true"></i>The preview runs in a sandboxed frame, so your code can never affect this page. Changes are not saved.';
  var explain = el('div', 'pg-explain'); explain.setAttribute('aria-live', 'polite');
  host.appendChild(toolbar); host.appendChild(grid); host.appendChild(explain); host.appendChild(note);

  // ---- behaviour ----
  var cur = presets[0], timer, hasLog = false;

  function showTab(t) {
    tabs.querySelectorAll('.pg-tab').forEach(function (b) {
      var on = b.dataset.tab === t; b.classList.toggle('active', on); b.setAttribute('aria-selected', on);
    });
    Object.keys(ed).forEach(function (k) { ed[k].hidden = k !== t; });
  }
  function run() {
    log.textContent = 'Nothing logged yet.'; hasLog = false;
    var bridge = '<script>(function(){function s(t,a){parent.postMessage({pg:1,t:t,m:Array.prototype.map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}console.log=function(){s("log",arguments)};window.onerror=function(m){s("err",[m])};window.addEventListener("unhandledrejection",function(e){s("err",[e.reason])})})();<\/script>';
    var head = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      (isBS ? '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">' : '') +
      '<style>' + ed.css.value.replace(/<\/style/gi, '<\\/style') + '</style>';
    var tail = (isBS ? '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>' : '') +
      bridge + '<script>' + ed.js.value.replace(/<\/script/gi, '<\\/script') + '<\/script>';
    frame.srcdoc = '<!doctype html><html><head>' + head + '</head><body>' + ed.html.value + tail + '</body></html>';
    status.textContent = 'Updated'; status.classList.add('ok');
    setTimeout(function () { status.textContent = 'Live'; }, 900);
  }
  function load(p) {
    cur = p;
    ed.html.value = p.html; ed.css.value = p.css; ed.js.value = p.js;
    showTab(p.tab); run(); renderExplain(p);
  }
  function renderExplain(p) {
    var e = EXPLAIN[p.id]; explain.textContent = '';
    if (!e) return;
    explain.appendChild(el('h3', null, 'What this example demonstrates'));
    explain.appendChild(el('p', null, e.what));
    explain.appendChild(el('h3', null, 'How it works'));
    var ol = el('ol'); e.how.forEach(function (t) { ol.appendChild(el('li', null, t)); });
    explain.appendChild(ol);
  }
  window.addEventListener('message', function (e) {
    if (!e.data || !e.data.pg || e.source !== frame.contentWindow) return;
    if (!hasLog) { log.textContent = ''; hasLog = true; }
    log.textContent += (e.data.t === 'err' ? 'Error: ' : '> ') + e.data.m + '\n';
  });
  Object.keys(ed).forEach(function (t) {
    ed[t].addEventListener('input', function () { status.textContent = 'Typing…'; clearTimeout(timer); timer = setTimeout(run, 500); });
    ed[t].addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); this.setRangeText('  ', this.selectionStart, this.selectionEnd, 'end'); }
    });
  });
  tabs.querySelectorAll('.pg-tab').forEach(function (b) { b.addEventListener('click', function () { showTab(b.dataset.tab); }); });
  presets.forEach(function (p, i) {
    var c = el('button', 'pg-chip' + (i === 0 ? ' active' : ''), p.label); c.type = 'button';
    c.addEventListener('click', function () {
      chips.querySelectorAll('.pg-chip').forEach(function (x) { x.classList.toggle('active', x === c); });
      load(p);
    });
    chips.appendChild(c);
  });
  widths.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      widths.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x === b); });
      frame.style.width = b.dataset.w;
    });
  });
  runBtn.addEventListener('click', run);
  resetBtn.addEventListener('click', function () { load(cur); });
  load(presets[0]);
})();
