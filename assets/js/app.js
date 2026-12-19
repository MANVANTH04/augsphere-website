/* Page behaviour: navigation, showcases, search, lessons, saved progress and email drafts. */

const $ = q => document.querySelector(q)
const $$ = q => [...document.querySelectorAll(q)]
const main = $('main')
const nav = $('nav')
const menuButton = $('#menu')
const more = $('nav details')
const page = document.body.dataset.page
const calm = matchMedia('(prefers-reduced-motion: reduce)')

/* ---------- Progress saved in this browser ---------- */

const STORE = 'augLabsV3'

function load() {
  let saved = {}
  try {
    saved = JSON.parse(localStorage.getItem(STORE)) || {}
  } catch {}
  const s = { ...DEFAULT_STATE, ...saved }
  s.done = Array.isArray(s.done) ? s.done.filter((n, i, all) => LESSONS[n] && all.indexOf(n) === i) : []
  s.pos = s.pos && typeof s.pos === 'object' ? s.pos : {}
  if (!KITS[s.kit]) s.kit = DEFAULT_STATE.kit
  if (!EXTRAS[s.extra]) s.extra = 0
  if (!LESSONS[s.last]) s.last = 0
  return s
}

function save(changes) {
  Object.assign(S, changes)
  try {
    localStorage.setItem(STORE, JSON.stringify(S))
  } catch {}
}

/* ---------- Navigation ---------- */

function toggleMenu(open) {
  nav.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', nav.classList.contains('open'))
}

menuButton.onclick = () => toggleMenu()
nav.addEventListener('click', e => {
  if (!e.target.closest('a')) return
  toggleMenu(false)
  more.open = false
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (more.open) {
    more.open = false
    more.querySelector('summary').focus()
  } else if (nav.classList.contains('open')) {
    toggleMenu(false)
    menuButton.focus()
  }
})
$('.to-content').onclick = e => {
  e.preventDefault()
  main.focus()
}

/* ---------- Clicks inside the page ---------- */

document.addEventListener('click', e => {
  if (!more.contains(e.target)) more.open = false

  const tab = e.target.closest('[data-tab]')
  if (tab) {
    const panels = [...tab.closest('.showcase').children]
    panels.forEach((panel, i) => (panel.hidden = i !== +tab.dataset.tab))
    panels[tab.dataset.tab].querySelector('.tabs .on').focus({ preventScroll: true })
  }

  const scroll = e.target.closest('[data-scroll]')
  if (scroll) $(scroll.dataset.scroll).scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' })

  const extra = e.target.closest('[data-extra]')
  if (extra) {
    save({ extra: +extra.dataset.extra })
    show('printers', true)
    $('.tabs .on').focus({ preventScroll: true })
  }
})

/* ---------- Email drafts ---------- */

const mailto = (subject, lines) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`

function draftLink(label, href) {
  const a = document.createElement('a')
  a.className = 'link'
  a.textContent = label
  a.href = href
  return a
}

/* ---------- What each view needs once it is on the page ---------- */

const SETUP = {
  home: particles,

  labs() {
    const cards = $$('.card')
    const search = $('input[type=search]')
    const filters = $$('[data-filter]')
    let subject = 0
    const apply = () => {
      const q = search.value.trim().toLowerCase()
      PROJECTS.forEach((p, i) => {
        const text = [p.title, p.subject, p.note, p.id, p.keywords].join(' ').toLowerCase()
        cards[i].hidden = (subject && subject !== i + 1) || !text.includes(q)
      })
      $('.empty').textContent = cards.every(c => c.hidden) ? 'No matches. Try another subject or search term.' : ''
    }
    search.oninput = apply
    filters.forEach((b, i) => {
      b.onclick = () => {
        subject = i
        filters.forEach((f, j) => {
          f.classList.toggle('on', i === j)
          f.setAttribute('aria-pressed', i === j)
        })
        apply()
      }
    })
    apply()
  },

  contact() {
    const form = $('form')
    const message = $('#message')
    const topic = new URLSearchParams(location.search).get('topic')
    if (topic) {
      const equipment = [...COLLECTIONS.materials, ...COLLECTIONS.products].some(item => item.tab === topic)
      form.elements.details.value = `I would like to discuss ${topic}. `
      form.elements.type.value = equipment ? 'Printers and materials' : topic === 'Education' ? 'Education and lab setup' : topic === '3D printing foundations' ? 'Augsphere Labs' : 'Industrial project'
    }
    form.onsubmit = e => {
      e.preventDefault()
      const d = new FormData(form)
      message.replaceChildren(draftLink('Open your draft in email ↗', mailto(d.get('type'), [d.get('details'), 'Reply to ' + d.get('reply')])))
    }
    form.oninput = () => message.replaceChildren()
  },

  enrol() {
    $('form').onsubmit = e => {
      e.preventDefault()
      save({ name: new FormData(e.target).get('nickname').trim(), enrolled: true })
      location.href = route('access')
    }
  },

  check() {
    $('form').onsubmit = e => {
      e.preventDefault()
      save({ model: new FormData(e.target).get('model').trim(), lab: false })
      location.href = route(S.enrolled ? 'workshop' : 'files')
    }
  },

  quote() {
    const form = $('form')
    const result = $('#result')
    form.onsubmit = e => {
      e.preventDefault()
      const d = new FormData(form)
      const lines = [
        `Please send a quote for ${KITS[S.kit].title}.`,
        'Project: Robotic arm',
        'Additional project: ' + (S.extra ? EXTRAS[S.extra].title : 'None'),
        'Reply to: ' + d.get('reply'),
        'Emirate: ' + d.get('emirate'),
        'Budget: ' + (d.get('budget') ? d.get('budget') + ' AED' : 'Open'),
        'Existing printer: ' + (S.model || 'Unspecified'),
        d.get('notes'),
      ].filter(Boolean)
      save({ draft: true })
      const draft = document.createElement('textarea')
      draft.readOnly = true
      draft.rows = lines.length + 1
      draft.setAttribute('aria-label', 'Draft')
      draft.value = lines.join('\n')
      const to = document.createElement('small')
      to.textContent = 'To ' + EMAIL
      result.replaceChildren(draftLink('Open email app ↗', mailto('Augsphere Labs quote', lines)), ' · ', draftLink('My workshop', route('workshop')), draft, to)
      result.scrollIntoView({ block: 'nearest' })
    }
    form.oninput = e => {
      if (!result.contains(e.target)) result.replaceChildren()
    }
  },
}

function setupLesson(i) {
  const video = $('video')
  const steps = $$('[data-time]')
  save({ last: i })
  const resume = () => {
    if (S.pos[i]) video.currentTime = S.pos[i]
  }
  if (video.readyState) resume()
  else video.onloadedmetadata = resume
  video.ontimeupdate = () => {
    if (!video.ended) S.pos[i] = video.currentTime
    save()
    steps.forEach((b, k) => b.classList.toggle('on', Math.min(Math.floor(video.currentTime / 5), steps.length - 1) === k))
  }
  video.onended = () => {
    S.pos[i] = 0
    if (!S.done.includes(i)) S.done.push(i)
    save()
  }
  steps.forEach(b => {
    b.onclick = () => {
      video.currentTime = +b.dataset.time
      video.play().catch(() => {})
    }
  })
}

/* Drifting sparks around the home page lattice */
function particles() {
  const c = $('canvas')
  const g = c.getContext('2d')
  let mx = 0.5
  let my = 0.5
  c.width = c.height = 900
  c.onpointermove = e => {
    mx = e.offsetX / c.clientWidth
    my = e.offsetY / c.clientHeight
  }
  const dots = Array.from({ length: 250 }, () => [Math.random() * 6.28, Math.random() * 130, Math.random() * 2 + 0.5])
  function tick(t) {
    if (!c.isConnected) return
    g.clearRect(0, 0, 900, 900)
    for (const [start, r, z] of dots) {
      const a = start + t * 0.00005 * z
      const x = 450 + (350 + r) * Math.cos(a)
      const y = 450 + (270 + r) * Math.sin(a) - 0.4 * (x - 450)
      g.fillStyle = z > 2 ? '#ff9147' : '#82cbff'
      g.globalAlpha = 0.55 + 0.4 * Math.sin(a * 4)
      g.beginPath()
      g.arc(x + (mx - 0.5) * z * 25, y + (my - 0.5) * z * 25, z, 0, 7)
      g.fill()
    }
    if (!calm.matches) requestAnimationFrame(tick)
  }
  tick(0)
}

/* ---------- Showing a view ---------- */

/* Works out what the address is asking for, applying choices carried in the link. */
function resolve() {
  const view = location.hash.slice(1)
  if (!PAGES[view] && !VIEW_OWNER[view]) return page
  if (/^kit\d$/.test(view)) {
    save({ kit: Number(view.slice(-1)) })
    return 'kits'
  }
  if (view === 'shared') {
    save({ lab: true, model: '' })
    return 'files'
  }
  if (/^lesson[1-5]$/.test(view) && !S.enrolled) return 'enrol'
  return view
}

let current

function show(view, keepScroll) {
  main.innerHTML = viewHTML(view)
  ready(view)
  if (!keepScroll) scrollTo({ top: 0, behavior: 'instant' })
}

function ready(view) {
  current = view
  const owner = PAGES[view] ? view : VIEW_OWNER[view]
  document.body.classList.toggle('light', ['kits', 'check'].includes(view))
  document.title = PAGES[view] ? PAGES[view].title : $('h1').textContent.replace(/\.$/, '') + ' | Augsphere'
  $$('a[data-page]').forEach(a => {
    a.classList.toggle('on', a.dataset.page === owner)
    if (a.dataset.page === owner) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  const project = PROJECTS.findIndex(p => p.id === view)
  if (project > 0) $('.actions a').onclick = () => save({ extra: project })
  if (/^lesson/.test(view)) setupLesson(Number(view.slice(-1)))
  else SETUP[view]?.()
}

const family = view => view.replace(/\d$/, '')

/* A page restored with the back button may be showing old progress. */
addEventListener('pageshow', e => {
  if (!e.persisted) return
  S = load()
  if (['kits', 'workshop', 'access', 'printers', 'quote'].includes(current)) show(current, true)
})

S = load()
if (main.dataset.static === undefined) {
  const view = resolve()
  /* The page already contains its default view, unless saved progress changes it. */
  if (view === page && !['kits', 'workshop'].includes(page)) ready(view)
  else show(view)

  addEventListener('hashchange', () => {
    toggleMenu(false)
    const view = resolve()
    /* Choosing another kit or arm part updates the page in place. */
    const inPlace = current && family(view) === family(current) && !/^lesson/.test(view)
    show(view, inPlace)
    if (inPlace) $('.row.on')?.focus({ preventScroll: true })
    else main.focus({ preventScroll: true })
  })
}
document.documentElement.classList.remove('pending')
