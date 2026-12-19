/* All of the words on the site live here.
   After editing, run:  node tools/build.mjs  */

const EMAIL = 'aatif@augsphere.com'
const SLOGAN = 'Creativity out of curiosity'

/* ---------- Pages ---------- */

const PAGES = {
  home: { file: 'index.html', nav: 'Home', title: 'Augsphere | Creativity out of curiosity', description: 'Learn 3D printing with Augsphere Labs, explore printer kits and develop your next product with engineering support in the UAE.' },
  explore: { file: 'explore.html', nav: 'Explore', title: 'Explore | Augsphere', description: 'Explore 3D printing projects, challenges and concepts across mechanics, product design, engineering and architecture.' },
  labs: { file: 'labs.html', nav: 'Augsphere Labs', title: 'Augsphere Labs | Creativity out of curiosity', description: 'Explore a 3D-printed robotic arm in six short animations, browse projects and preview the Augsphere Labs foundations course.' },
  products: { file: 'products.html', nav: 'Products', title: 'Products | Augsphere', description: 'Filament printers, resin printers, materials and project kits. Request UAE pricing from Augsphere.' },
  materials: { file: 'materials.html', nav: 'Materials', title: 'Materials | Augsphere', description: 'Compare PLA, PETG, TPU and resin for prototypes, workshop parts, flexible samples and detailed models.' },
  solutions: { file: 'solutions.html', nav: 'Industrial solutions', title: 'Industrial solutions | Augsphere', description: 'Prototyping, design support, jigs and fixtures, and small batch 3D printing for engineering teams in the UAE.' },
  industries: { file: 'industries.html', nav: 'Industries', title: 'Industries | Augsphere', description: 'See how 3D printing can be applied in manufacturing, architecture, education, consumer products and engineering.' },
  kits: { file: 'kits.html', nav: 'Project kits', title: 'Project kits | Augsphere', description: 'Build your robotic arm kit: project hardware, a printer or a complete home setup. Request a quote in the UAE.' },
  workshop: { file: 'workshop.html', nav: 'My workshop', title: 'My workshop | Augsphere', description: 'Save your Augsphere Labs lessons, plan a kit and pick up where you stopped.' },
  about: { file: 'about.html', nav: 'About', title: 'About | Augsphere', description: 'Augsphere brings 3D printing equipment, hands-on learning and engineering support together for students, creators and businesses in the UAE.' },
  contact: { file: 'contact.html', nav: 'Contact', title: 'Contact | Augsphere', description: 'Tell Augsphere what you want to make, where you are based and what help you need.' },
}

/* ---------- Images (assets/img/<name>.webp) ---------- */

const IMAGES = {
  'robotic-arm': 'Desktop robotic arm lifting a glowing blue cube',
  'arm-exploded': 'Exploded view of the robotic arm showing its shells, servos and fasteners',
  'gripper-assembly': 'Hands fitting a screw into the printed gripper',
  'student-with-arm': 'A student smiling at a robotic arm on their desk',
  'filament-printer': 'Enclosed filament 3D printer making an orange part',
  'home-setup': 'Filament printer with spools, servos, bearings and fasteners',
  'printing-closeup': 'Printer nozzle laying down layers of orange filament',
  rover: 'A small orange and white rover robot',
  'lattice-ring': 'A metal lattice forming from particles',
  impeller: 'Impeller shown changing from sketch to wireframe to finished metal',
  'printed-objects': 'Printed pavilion, vase, gear and gripper',
  ecosystem: 'Three layers of the Augsphere ecosystem',
  'pump-assembly': 'Pump parts in a row: seals, impeller and casing',
  'printed-designs': 'Printed lattice shoe, vase, hand and house model',
  'filament-spools': 'Blue, white and orange filament spools',
  'resin-printer': 'Resin printer beside a detailed tower model',
  'assembly-jig': 'Blue jig holding a machined metal housing in place',
  pavilion: 'Architectural scale model of a pavilion with a curved roof',
}

/* ---------- Tabbed showcases ---------- */

const COLLECTIONS = {
  shape: [
    { tab: 'Sketch', image: 'impeller', title: 'Start with the flow', text: 'Sketch the path from the central opening to the edge. Where should the blades guide the water?' },
    { tab: 'Design', image: 'impeller', title: 'Give the blades depth', text: 'Set a hub diameter, curve a single blade and repeat it around the axis.' },
    { tab: 'Slice', image: 'printing-closeup', title: 'Read each layer', text: 'Preview the blade edges in the slicer. Look for thin details that disappear between layers.' },
    { tab: 'Test fit', image: 'pump-assembly', title: 'Will it fit the housing?', text: 'Use the first model to check clearances and assembly order before committing to a working design.' },
  ],
  gallery: [
    { tab: 'Mechanics', image: 'robotic-arm', title: 'Pick up a cube', text: 'Explore a gripper, trace its linkage and see how a servo moves two fingers.', link: 'arm', label: 'Explore the build' },
    { tab: 'Product design', image: 'printed-designs', title: 'Can you print a softer step?', text: 'Try different lattice patterns in a shoe sole sample and compare how they bend.', link: 'sole', label: 'Preview challenge' },
    { tab: 'Engineering', image: 'impeller', title: 'Shape an impeller', text: 'Explore how a flat drawing becomes a three-dimensional set of blades.', link: 'impeller', label: 'See concept' },
    { tab: 'Architecture', image: 'pavilion', title: 'Model a pavilion', text: 'Experiment with repeating ribs and the shadows they cast at scale.', link: 'pavilion', label: 'See concept' },
  ],
  products: [
    { tab: 'Filament printers', image: 'filament-printer', title: 'Build parts at your desk.', text: 'For a first project, start with the largest part. Check that it fits the print bed and that the printer supports your chosen filament.', link: 'printers', label: 'Find my printer' },
    { tab: 'Resin printers', image: 'resin-printer', title: 'Capture the small details.', text: 'Considering miniatures or fine architectural details? Include washing and curing equipment in your workspace plan.', label: 'Ask about resin printers' },
    { tab: 'Materials', image: 'filament-spools', title: 'Choose what goes in.', text: 'Compare filament and resin options for a display model, a working hinge or a flexible sample.', link: 'materials', label: 'Explore materials' },
    { tab: 'Project kits', image: 'home-setup', title: 'Bring the entire build home.', text: 'See which parts come off the printer and which motors, electronics and fasteners you will need separately.', link: 'kits', label: 'Compare kits' },
  ],
  materials: [
    { tab: 'PLA', image: 'filament-spools', title: 'First prototypes', text: 'Consider PLA filament for a desk model or a first fit check. Tell us about any heat exposure before choosing a grade.', label: 'Ask about PLA' },
    { tab: 'PETG', image: 'assembly-jig', title: 'Workshop parts', text: 'For a bracket or fixture, compare rigidity, wear and the fit of mating parts on a small test print.', label: 'Ask about PETG' },
    { tab: 'TPU', image: 'printed-designs', title: 'Flexible samples', text: 'Start with a small lattice to explore how wall thickness and spacing affect flexibility. Check the feed system against the filament grade.', label: 'Ask about TPU' },
    { tab: 'Resin', image: 'resin-printer', title: 'Detailed models', text: 'For fine surface features, match the resin to the printer and curing system. Request the manufacturer’s handling information with your quote.', label: 'Ask about Resin' },
  ],
  solutions: [
    { tab: 'Prototyping', image: 'pump-assembly', title: 'Will it fit the housing?', text: 'Share the mating surfaces, the dimensions that matter and the test you want to run. Start with a fit model before ordering a batch.' },
    { tab: 'Design support', image: 'impeller', title: 'From sketch to printable part', text: 'Bring a sketch and the constraints. Identify thin walls, overhangs and surfaces that need a particular finish.' },
    { tab: 'Jigs & fixtures', image: 'assembly-jig', title: 'Hold the part in place.', text: 'Show us the assembly step. Identify where the part should rest and where the operator needs tool access.' },
    { tab: 'Small batches', image: 'printing-closeup', title: 'Start with one sample.', text: 'Agree on a reference part, finish and acceptance criteria. Share the quantity and delivery window for a batch quotation.' },
  ],
  industries: [
    { tab: 'Manufacturing', image: 'assembly-jig', title: 'Repeatable assembly', text: 'A locating jig can hold a housing while the operator fits a component. Compare alignment across repeated trials.' },
    { tab: 'Architecture', image: 'pavilion', title: 'A roof you can hold', text: 'Use a scale model to review roof geometry, light and access with a client before revising the full design.' },
    { tab: 'Education', image: 'student-with-arm', title: 'Build a teaching lab', text: 'Choose the first classroom projects, then plan printers, materials and lesson time around class size.' },
    { tab: 'Consumer products', image: 'printed-designs', title: 'Try the shape first.', text: 'Compare form and grip across prototypes before selecting a production material.' },
    { tab: 'Engineering', image: 'pump-assembly', title: 'Check an assembly', text: 'Separate the housing, seals and impeller to review the order of assembly and clearances.' },
  ],
}

/* ---------- Home page ---------- */

const STARTING_POINTS = [
  ['Develop an idea', 'solutions'],
  ['Choose a 3D printer', 'products'],
  ['Solve a production problem', 'industries'],
  ['Learn to print', 'labs'],
  ['Plan a small batch', 'solutions'],
  ['Set up a lab', 'contact'],
]

/* ---------- Augsphere Labs ---------- */

const PROJECTS = [
  { id: 'arm', image: 'robotic-arm', title: 'Pick up a cube', subject: 'Mechanics', note: 'Robotic arm · 6 videos', cta: 'Explore build', keywords: 'servo gripper joint' },
  { id: 'sole', image: 'printed-designs', title: 'Design a shoe sole', subject: 'Product design', note: 'Lattice experiment · Preview', cta: 'Preview challenge', keywords: 'lattice shoe', status: 'Next challenge', heading: 'Can you print a softer step?', text: 'Design two samples for a shoe sole. Change the lattice spacing and compare how each bends.' },
  { id: 'impeller', image: 'impeller', title: 'Shape an impeller', subject: 'Engineering', note: 'CAD · Coming soon', cta: 'View concept', keywords: 'blade shaft', status: 'Coming soon', heading: 'Shape an impeller', text: 'Explore how blade angles change the path of water through a pump.' },
  { id: 'pavilion', image: 'pavilion', title: 'Model a pavilion', subject: 'Art & design', note: 'Architecture · Coming soon', cta: 'View concept', keywords: 'design building', status: 'Coming soon', heading: 'Model a pavilion', text: 'Experiment with arches and spans by building a small pavilion.' },
]

const ARM_PARTS = [
  { title: 'Print the shell', note: 'Base, gripper fingers and joint covers', text: 'The printed fingers hold the cube. Their spacing determines how wide the gripper can open.', spot: [10, 28] },
  { title: 'Add motion', note: 'Servos, controller, power supply and wiring', text: 'A servo turns a short lever. The linkage carries that movement to both fingers.', spot: [55, 18] },
  { title: 'Bring it together', note: 'Fit the hardware and test the grip', text: 'A broad base supports the arm as it reaches. Check the balance before lifting a load.', spot: [49, 76] },
]

/* Lesson 1 plays assets/video/lesson-1.mp4, and so on. Each step is 5 seconds. */
const LESSONS = [
  { title: 'How the gripper closes', steps: ['Follow the orange drive pin as it turns.', 'The linkage draws both jaws inward.', 'Both jaws meet the cube at the same time.'] },
  { title: 'Prepare the print files', steps: ['Each outline is a separate part.', 'Rotate the long parts to use the bed.', 'Check the gaps before slicing.'] },
  { title: 'Print the joint cover', steps: ['Start with the footprint of the cover.', 'The nozzle traces each layer in turn.', 'The layers stack to form the finished rim.'] },
  { title: 'Fit the servo', steps: ['Find the mounting pocket in the arm.', 'Match the servo tabs to the mounting holes.', 'Check that both tabs sit flat.'] },
  { title: 'Map the controls', steps: ['Each joint needs its own control channel.', 'Trace the signal from channel 2 to the elbow.', 'Channel 3 moves the gripper independently.'] },
  { title: 'Lift your first cube', steps: ['Centre the jaws above the cube.', 'Close both jaws around the sides.', 'Lift slowly and watch for slipping.'] },
]

const SYLLABUS = [
  ['Printing techniques', ['How a file becomes a print', 'Follow the filament', 'What holds up the next line?']],
  ['Printer setup', ['Match the machine to the job', 'Is this bench ready?', 'First startup and stop controls']],
  ['Filaments', ['Choose a filament for a purpose', 'Read the spool before the screen', 'A spool’s journey through the lab']],
  ['Alignment and calibration', ['Read the machine in three axes', 'What calibration tells you', 'Read the first layer']],
  ['Slicing', ['Import without surprises', 'Which print would you choose?', 'Can this job be released?']],
  ['First print and troubleshooting', ['Watch the first minute', 'Name the symptom first', 'Investigate one change at a time']],
  ['Finishing and inspection', ['When can the part come off?', 'What should stay on the part?', 'Would you accept this print?']],
]

/* ---------- Kits and printers ---------- */

const KITS = [
  { title: 'Project hardware only', note: 'Servos, controller, wiring, power supply and fasteners', image: 'arm-exploded' },
  { title: 'Printer only', note: 'You already have materials and hardware.', image: 'filament-printer' },
  { title: 'Complete home setup', note: 'Printer, filament and project hardware', image: 'home-setup' },
]

const EXTRAS = [
  { title: 'Robotic arm only', text: 'Check the largest arm segment and gripper tolerances.' },
  { title: 'Shoe sole', text: 'Include support for flexible materials and test samples.' },
  { title: 'Impeller', text: 'Include blade detail and surface finish in the review.' },
  { title: 'Pavilion', text: 'Check the longest span and options for modular printing.' },
]

/* ---------- About ---------- */

const JOURNEY = [
  ['Available to try', 'Learn and build', 'Try a guided project, save your progress on this device and explore equipment for a home or shared lab.'],
  ['Planned', 'Sell an original design', 'We plan to give creators a marketplace where customers can license their printable designs and make them locally.'],
  ['Long-term goal', 'Lead a product business', 'Our aim is to connect promising creators with manufacturers in India, train them to manage their products and sell finished goods through Augsphere Souq.'],
]

/* ---------- Contact ---------- */

const ENQUIRY_TYPES = ['General enquiry', 'Printers and materials', 'Industrial project', 'Education and lab setup', 'Augsphere Labs']
