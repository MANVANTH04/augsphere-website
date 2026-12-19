/* Turns the content into HTML. Used by the browser and by tools/build.mjs,
   so this file must not touch document, location or localStorage. */

/* Hash views and the page each one belongs to, e.g. labs.html#lesson0 */
const VIEW_OWNER = {
  arm: 'labs', arm0: 'labs', arm1: 'labs', arm2: 'labs',
  lesson0: 'labs', lesson1: 'labs', lesson2: 'labs', lesson3: 'labs', lesson4: 'labs', lesson5: 'labs',
  sole: 'labs', impeller: 'labs', pavilion: 'labs', enrol: 'labs',
  printers: 'products',
  access: 'kits', check: 'kits', quote: 'kits', files: 'kits', shared: 'kits', kit0: 'kits', kit1: 'kits', kit2: 'kits',
}

const DEFAULT_STATE = { done: [], kit: 2, extra: 0, pos: {}, last: 0 }
let S = { ...DEFAULT_STATE }

/* ---------- Small building blocks ---------- */

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const two = n => '0' + n
const route = v => (PAGES[v] ? PAGES[v].file : PAGES[VIEW_OWNER[v]].file + '#' + v)

const img = (name, eager) =>
  `<img src="assets/img/${name}.webp" alt="${esc(IMAGES[name])}" width="621" height="621"${eager ? '' : ' loading="lazy"'}>`
const art = (name, eager = true) => `<div class="art">${img(name, eager)}</div>`

const link = (label, href, secondary) => `<a class="btn${secondary ? ' secondary' : ''}" href="${href}">${esc(label)}　›</a>`
const btn = (label, view, secondary) => link(label, route(view), secondary)
const enquiry = (topic, label, secondary) => link(label, 'contact.html?topic=' + encodeURIComponent(topic), secondary)
const actions = (...items) => `<div class="actions">${items.join('')}</div>`

const heading = (label, title, text) => `<em>${esc(label)}</em><h1>${esc(title)}</h1>${text ? `<p>${esc(text)}</p>` : ''}`
const split = (left, right, cls = '') => `<section class="split ${cls}"><div>${left}</div>${right}</section>`

const row = (mark, title, note, view, on) =>
  `<a class="row${on ? ' on' : ''}" href="${route(view)}"${on ? ' aria-current="true"' : ''}><span class="num">${mark}</span><span>${esc(title)}${note ? `<small>${esc(note)}</small>` : ''}</span>›</a>`

const tabs = (items, attr, active, label) =>
  `<div class="tabs" role="group" aria-label="${esc(label)}">${items
    .map((t, i) => `<button type="button" aria-pressed="${i === active}"${i === active ? ' class="on"' : ''} ${attr}="${i}">${esc(t)}</button>`)
    .join('')}</div>`

const chapter = (n, label, html, cls = '') =>
  `<section class="chapter ${cls}"><em>${two(n)}　/　${esc(label)}</em>${html}</section>`

const duo = (title, text, image, ...links) =>
  `<div class="stage"><div><h2>${esc(title)}</h2><p>${esc(text)}</p>${actions(...links)}</div>${art(image, false)}</div>`

/* A showcase holds every tab's panel in the page. Only the active one is visible. */
function showcase(key, active = 0, eager = false) {
  const list = COLLECTIONS[key]
  const names = list.map(item => item.tab)
  const panels = list.map((item, i) => {
    let links
    if (key === 'shape') links = btn('Explore engineering', 'solutions')
    else if (item.link) links = btn(item.label, item.link)
    else links = enquiry(item.tab, item.label || 'Discuss this application')
    if (key === 'products') links += enquiry(item.tab, 'Request pricing', true)
    return `<div class="stage"${i === active ? '' : ' hidden'}><div>${tabs(names, 'data-tab', i, 'Choose a topic')}<h2>${esc(item.title)}</h2><p>${esc(item.text)}</p>${actions(links)}</div>${art(item.image, eager && i === active)}</div>`
  })
  return `<div class="showcase">${panels.join('')}</div>`
}

const destination = (key, name, label, note) =>
  `<section class="destination"><h1 class="sr-only">${esc(name)}</h1><em>${esc(name + ' / ' + label)}</em>${showcase(key, 0, true)}<small>${esc(note)}</small></section>`

/* ---------- Pages ---------- */

const homePage = () =>
  `<section class="hero split intro"><div class="copy"><div class="slogan">${SLOGAN}</div><h1>What if<br>you could<br><span>create it?</span></h1><p>Learn 3D printing, make your first prototype and see where an original idea could take you.</p>${actions(btn('Explore the possibilities', 'explore'), btn('Start a free lesson', 'lesson0', true))}<button type="button" class="skip" data-scroll=".chapter">↓　Scroll to see how it works</button></div><div class="scene">${img('lattice-ring', true)}<canvas aria-hidden="true"></canvas></div></section>` +
  chapter(2, 'From sketch to assembly', showcase('shape'), 'paper') +
  chapter(3, 'Find your starting point', `<div class="stage"><div><h2>What brings you here?</h2>${STARTING_POINTS.map(([t, v], i) => row(two(i + 1), t, '', v)).join('')}</div>${art('printed-objects', false)}</div>`) +
  chapter(4, 'The Augsphere ecosystem', `<div class="stage"><div><h2>One idea, three ways to start.</h2>${row('01', 'Augsphere Labs', 'Follow a guided project.', 'labs')}${row('02', 'Hardware & materials', 'Choose your own equipment.', 'products')}${row('03', 'Industrial solutions', 'Work through a manufacturing challenge.', 'solutions')}</div>${art('ecosystem', false)}</div>`, 'reverse') +
  chapter(5, 'Technology showroom', duo('What belongs on your workbench?', 'Choose a printer around the parts you want to make, then see the materials and equipment each build needs.', 'home-setup', btn('Browse products', 'products'), btn('Find my printer', 'printers', true)), 'paper') +
  chapter(6, 'Engineering in action', duo('Every millimetre matters.', 'Look inside a pump assembly. How will the impeller clear the casing? A fit prototype can reveal a problem before a batch is made.', 'pump-assembly', btn('Industrial solutions', 'solutions'), btn('View industries', 'industries', true)), 'reverse') +
  chapter(7, 'Possibility gallery', showcase('gallery', 1), 'paper') +
  chapter(8, 'Augsphere Labs', duo('You could build this at home.', 'Start with the gripper. Watch the mechanism move, then follow six short lessons and save the project to your workshop.', 'student-with-arm', btn('Watch a free lesson', 'lesson0'), btn('Browse Labs', 'labs', true)), 'reverse') +
  chapter(9, SLOGAN, `<h2>What will you create?</h2>${actions(btn('Explore technology', 'products'), btn('Discuss an idea', 'contact', true), btn('Our story', 'about', true))}`, 'closing')

const labsPage = () =>
  `<section class="hero split"><div class="copy"><div class="slogan">${SLOGAN}</div><h1>You could<br>build this<br>at home.</h1><p>Explore a robotic arm in six short animations. See how the gripper closes, how the parts fit and what it takes to lift a cube.</p>${actions(btn('Watch a free lesson', 'lesson0'), '<button type="button" class="btn secondary" data-scroll=".top">Browse projects ↓</button>')}</div><div class="scene">${img('robotic-arm', true)}<a class="link" href="${route('arm')}">＋　Look inside the arm</a></div></section>` +
  `<section><em>Augsphere Labs</em><div class="top"><h2>What do you want to build?</h2><input aria-label="Search projects" type="search" placeholder="Search projects, skills or parts…"></div>${tabs(['All projects', ...PROJECTS.map(p => p.subject)], 'data-filter', 0, 'Filter projects by subject')}<div class="grid">${PROJECTS.map(p => `<a class="card" href="${route(p.id)}">${img(p.image)}<h3>${esc(p.title)}</h3><small>${esc(p.note)}</small><span class="link">${esc(p.cta)}　›</span></a>`).join('')}</div><p class="empty" role="status"></p></section>` +
  `<section class="chapter paper"><em>Course preview　 /　 7 modules　 /　 21 planned videos</em><h2>My first successful print</h2><p>Start with a digital file. Finish by inspecting a real part and deciding whether to print it again. Open a module to preview the curriculum.</p><div class="modules">${SYLLABUS.map(([t, items], i) => `<details><summary>${two(i + 1)}　${esc(t)}</summary><ol>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('')}</div>${actions(enquiry('3D printing foundations', 'Ask about the course'))}</section>`

const aboutPage = () =>
  split(heading('Our story / Aatif BK, founder', 'Who gets to become an inventor?', 'Growing up in a middle-class family in India, Aatif wondered how many ideas never left a student’s desk because their creator had no way to build, test or sell them.') + '<p>Augsphere began with a question. What if that student could learn to make a product and one day run the business behind it?</p>' + actions(btn('Visit Augsphere Labs', 'labs'), btn('Talk to us', 'contact', true)), art('student-with-arm')) +
  `<section class="chapter paper"><em>The creator journey</em><h2>From a first print to a first customer.</h2><div class="vision">${JOURNEY.map(([stage, t, p], i) => `<article><small>${two(i + 1)}　/　${esc(stage)}</small><h3>${esc(t)}</h3><p>${esc(p)}</p></article>`).join('')}</div></section>` +
  `<section><em>UAE / Enquiries</em><h2>What would you like to build?</h2>${actions(btn('Explore equipment', 'products'), btn('Discuss a project', 'contact', true))}</section>`

const contactPage = () =>
  split(
    heading('Contact Augsphere', 'What are you working on?', 'Tell us what you want to make, where you are based and what help you need. Review your message before sending it from your email app.') + `<a class="link" href="mailto:${EMAIL}">${EMAIL} ↗</a>`,
    `<form class="panel" action="mailto:${EMAIL}" method="post" enctype="text/plain"><label>Enquiry<select name="type">${ENQUIRY_TYPES.map(t => `<option>${esc(t)}</option>`).join('')}</select></label><label>Reply email<input required type="email" name="reply" autocomplete="email"></label><label>Project details<textarea required rows="5" name="details"></textarea></label><button class="btn">Prepare email draft　›</button><p id="message" role="status"></p></form>`
  )

/* ---------- Labs, kit and workshop views ---------- */

function armView(active) {
  return split(
    heading('Featured project / Guided build', 'Inside the arm.') + ARM_PARTS.map((p, i) => row(two(i + 1), p.title, p.note, 'arm' + i, i === active)).join('') + `<p>${esc(ARM_PARTS[active].text)}</p>` + actions(btn('Play lesson 01', 'lesson0'), btn('See equipment', 'access', true)),
    `<div class="art">${img('arm-exploded', true)}${ARM_PARTS.map(({ title, spot: [x, y] }, i) => `<a class="hot${i === active ? ' on' : ''}" href="${route('arm' + i)}" aria-label="${esc(title)}" style="--x:${x}%;--y:${y}%">${i + 1}</a>`).join('')}</div>`
  )
}

function lessonView(i) {
  const { title, steps } = LESSONS[i]
  const last = i === LESSONS.length - 1
  const next = S.enrolled ? (last ? btn('Finish project', 'workshop') : btn('Next lesson', 'lesson' + (i + 1))) : btn('Enrol in this project', 'enrol')
  return split(
    `<video controls playsinline preload="metadata" width="960" height="540" aria-label="${esc(title)}" poster="assets/img/lesson-${i + 1}-poster.webp" src="assets/video/lesson-${i + 1}.mp4"></video><small>Silent animation　 /　 Select a step to replay it</small>` + actions(btn('Inside the arm', 'arm', true), btn('Equipment', 'access', true)),
    `<div>${heading(`Lesson ${two(i + 1)} / ${i ? 'Robotic arm' : 'Free preview'}`, title)}${steps.map((t, k) => `<button type="button" class="row" data-time="${k * 5}"><span class="num">00:${['00', '05', '10'][k]}</span><span>${esc(t)}</span></button>`).join('')}${actions(next, S.enrolled ? btn('Workshop', 'workshop', true) : '')}</div>`,
    'player'
  )
}

function workshopPage() {
  if (!S.enrolled)
    return split(heading('My workshop', 'Your first build starts here.', 'Save your lessons, plan a kit and pick up where you stopped. You can begin without a printer.') + actions(btn('Enrol for free', 'enrol'), btn('Watch preview', 'lesson0', true)), art('student-with-arm'))
  const finished = S.done.length === LESSONS.length
  const setup = S.model ? 'Printer saved for review' : S.lab ? 'Shared lab' : KITS[S.kit].title
  const progress = i => (S.done.includes(i) ? 'Watched' : S.pos[i] ? `Resume at ${Math.floor(S.pos[i])}s` : '15 sec')
  const title = (S.name ? S.name + ' · ' : '') + (finished ? 'Six lessons complete.' : 'Ready for the next part?')
  return `<section>${heading('My workshop / Robotic arm', title)}<div class="split bench"><div>${art(finished ? 'student-with-arm' : 'printing-closeup')}${actions(btn('Resume lesson ' + two(S.last + 1), 'lesson' + S.last), btn('My equipment', 'access', true))}<p>${esc(setup)} · ${S.draft ? 'Quote draft prepared' : 'Robotic arm'}</p></div><div><small>${S.done.length} / ${LESSONS.length} watched · Saved in this browser</small><progress aria-label="Lessons watched" max="${LESSONS.length}" value="${S.done.length}"></progress>${LESSONS.map((l, i) => row(two(i + 1), l.title, progress(i), 'lesson' + i)).join('')}${actions(btn('Files & lab list', 'files', true), btn('Next challenge', 'sole', true))}</div></div></section>`
}

const enrolView = () =>
  split(
    heading('Your first project / Free enrolment', 'Keep your place.', 'Save the robotic arm, six short animations and the parts checklist. You can start before you have a printer.') + '<form><label>First name or nickname<input name="nickname" required maxlength="40" pattern=".*\\S.*" title="Enter a name or nickname" placeholder="How should we greet you?"></label><button class="btn">Save to my workshop　›</button></form><p><small>Saved only in this browser. No email or password required.</small></p>',
    art('student-with-arm')
  )

const accessView = () =>
  split(
    heading('Robotic arm / Equipment', 'Where will you print?') + row('01', 'Help me choose a printer', 'Plan for this project and the next.', 'printers') + row('02', 'I already have one', 'Save your model and check the requirements.', 'check') + row('03', 'At school or in a shared lab', 'Take a parts list to your instructor.', 'shared') + actions(btn('Decide later', S.enrolled ? 'workshop' : 'lesson0', true)),
    art('printing-closeup')
  )

const printersView = () =>
  split(
    heading('Printer finder / Robotic arm', 'What else will you print?', 'Choose another project for the equipment review.') + tabs(EXTRAS.map(x => x.title), 'data-extra', S.extra, 'Choose another project') + `<p>${esc(EXTRAS[S.extra].text)}</p>` + actions(btn('Compare kits', 'kits'), btn('Back to the arm', 'arm', true)) + '<small>Illustrative printer. Exact models and prices are confirmed by quotation.</small>',
    art('filament-printer')
  )

const checkView = () =>
  split(
    heading('Printer check / Robotic arm', 'Will my parts fit?', 'Save your exact model for review. Check build volume, nozzle and filament against each file before printing.') + `<form><label>Printer make and model<input required maxlength="90" name="model" pattern=".*\\S.*" title="Enter your printer model" placeholder="Enter your model" value="${esc(S.model || '')}"></label><button class="btn">Save for review　›</button></form><p>Compatibility has not yet been verified.</p>` + actions(btn('Parts checklist', 'files', true), btn('Missing parts', 'kit0', true)),
    art('arm-exploded')
  )

const kitsPage = () =>
  split(
    heading('Build your kit / Robotic arm', 'What do you need?') + KITS.map((k, i) => row(S.kit === i ? '✓' : two(i + 1), k.title, k.note, 'kit' + i, S.kit === i)).join('') + '<p>Starter lessons stay free with any option.</p>' + actions(btn('Request a quote', 'quote'), btn('Preview lesson', 'lesson0', true)),
    art(KITS[S.kit].image)
  )

const quoteView = () =>
  split(
    heading('Quote request / Review', KITS[S.kit].title) + `<p>Robotic arm${S.extra ? ' + ' + esc(EXTRAS[S.extra].title) : ''}</p><a class="link" href="${route('kits')}">Edit selection ›</a><div class="thumb">${art(KITS[S.kit].image)}</div>`,
    '<form class="panel"><h2>Request UAE pricing</h2><label>Reply email<input required type="email" name="reply" autocomplete="email"></label><label>Delivery emirate<input required name="emirate"></label><label>Budget in AED (optional)<input type="number" min="0" name="budget"></label><label>Items to exclude or questions<textarea name="notes"></textarea></label><button class="btn">Prepare email draft　›</button><div id="result" role="status"></div><small>Review and send from your email app. No payment is taken.</small></form>'
  )

const filesView = () =>
  split(
    heading('Shared lab / Project notes', 'Take it to the lab.', 'Download the parts checklist and a simple practice cube for your slicer. The full arm files and hardware specifications are pending validation.') + '<div class="actions"><a class="btn" download href="assets/files/parts-checklist.txt">Parts checklist ↓</a><a class="btn secondary" download href="assets/files/cube-20mm.stl">20 mm cube ↓</a></div>' + actions(btn('Back to workshop', 'workshop', true)),
    art('gripper-assembly')
  )

function projectView(p) {
  return split(heading(`${p.subject} / ${p.status}`, p.heading, p.text) + `<p>${SLOGAN}</p>` + actions(btn('Find a printer', 'printers'), btn('Browse Augsphere Labs', 'labs', true)), art(p.image))
}

/* ---------- View name -> HTML ---------- */

function viewHTML(view) {
  const n = Number(view.slice(-1)) || 0
  if (/^arm[012]?$/.test(view)) return armView(n)
  if (/^lesson[0-5]$/.test(view)) return lessonView(n)
  const project = PROJECTS.find(p => p.id === view)
  if (project) return projectView(project)
  return {
    home: homePage,
    explore: () => destination('gallery', 'Explore', 'Possibility gallery', 'Select a subject to see a project, challenge or concept.'),
    labs: labsPage,
    products: () => destination('products', 'Products', 'Technology showroom', 'Concept images are illustrative. Model, availability and UAE pricing are confirmed by quotation.'),
    materials: () => destination('materials', 'Materials', 'Select a material', 'Confirm compatibility with the exact machine and material grade before ordering.'),
    solutions: () => destination('solutions', 'Industrial solutions', 'Project planning', 'Illustrative applications. Feasibility and scope are reviewed for each project.'),
    industries: () => destination('industries', 'Industries', 'Application studies', 'These examples illustrate possible applications and are not customer case studies.'),
    kits: kitsPage,
    workshop: workshopPage,
    about: aboutPage,
    contact: contactPage,
    enrol: enrolView,
    access: accessView,
    printers: printersView,
    check: checkView,
    quote: quoteView,
    files: filesView,
  }[view]()
}
