const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const navLinks = [...document.querySelectorAll(".site-header nav a")];
const highSchoolGallery = document.querySelector("#high-school-gallery");
const collegeCategories = document.querySelector("#college-categories");
const collegeSubgallery = document.querySelector("#college-subgallery");
const collegeWorkspace = document.querySelector("#college-workspace");
const caseDialog = document.querySelector(".case-dialog");
const supportsNativeDialog = typeof HTMLDialogElement !== "undefined" && typeof caseDialog.showModal === "function";
const sketchHome = document.querySelector(".sketch-home");
const sketchLetters = [...document.querySelectorAll(".sketch-name .letter")];
const trailCanvas = document.querySelector(".butterfly-trails");
const trailContext = trailCanvas?.getContext("2d");
const butterflies = [...document.querySelectorAll("[data-butterfly]")];
const textTypeElements = [...document.querySelectorAll("[data-text-type]")];
const homeTrailLayer = document.querySelector(".home-trail-layer");
const homeStarsLayer = document.querySelector(".home-stars-layer");
const folderLinks = [...document.querySelectorAll("[data-folder-link]")];
const hsFolders = [...document.querySelectorAll("[data-hs-category]")];
const hsPanels = [...document.querySelectorAll("[data-hs-panel]")];
const pillNavLinks = [...document.querySelectorAll(".page-tabs .page-tab")];
const mobileNavLinks = [...document.querySelectorAll(".mobile-menu-link")];
const pillMenuButtons = [...document.querySelectorAll("[data-pill-menu-button]")];
const textTypeTimers = new WeakMap();
let collegeVisualGroupId = "drawings";
let collegeLightbox = null;
const noteForm = document.querySelector("[data-note-form]");
const noteInput = document.querySelector("[data-note-input]");
const noteWall = document.querySelector("[data-note-wall]");
const noteStorageKey = "jing-portfolio-contact-falling-notes-v6";
localStorage.removeItem("jing-portfolio-contact-falling-notes-v4");
localStorage.removeItem("jing-portfolio-contact-falling-notes-v5");
let contactNotes = [];

// Replace placeholder copy and image paths here as your real portfolio content becomes ready.
const highSchoolProjects = [
  {
    id: "hs-visual-arts",
    title: "Visual Arts: Pure Drawing",
    category: "Visual Arts",
    time: "High School",
    course: "Studio Art / Portfolio Preparation",
    tools: "Graphite, acrylic, watercolor, Photoshop",
    image: "assets/work-placeholder.svg",
    summary: "Observational drawing, color studies, and personal visual language development.",
    background: "This section introduces my early foundation in hand drawing, composition, material sensitivity, and visual storytelling.",
    outcome: "A curated gallery of pure drawing works that documents technical growth and an emerging personal style.",
    reflection: "These works trained my eye for proportion, rhythm, texture, and emotional pacing, which now supports my UI/UX design process."
  },
  {
    id: "hs-graphic-one",
    title: "Graphic Design System I",
    category: "Graphic Design",
    time: "High School",
    course: "Visual Communication",
    tools: "Illustrator, Photoshop, InDesign",
    image: "assets/work-placeholder.svg",
    summary: "A poster and identity exploration focused on hierarchy, contrast, and type-image balance.",
    background: "The project explored how a simple graphic system can communicate a theme through typography, image cropping, and layout rhythm.",
    outcome: "A set of posters and process pages showing visual directions, iterations, and final presentation boards.",
    reflection: "It helped me understand that strong design often comes from editing, spacing, and controlling attention instead of adding decoration."
  },
  {
    id: "hs-graphic-two",
    title: "Graphic Design System II",
    category: "Graphic Design",
    time: "High School",
    course: "Portfolio Design",
    tools: "Illustrator, Photoshop",
    image: "assets/work-placeholder.svg",
    summary: "A second graphic design project with a stronger emphasis on visual identity and sequencing.",
    background: "This project asked me to translate a concept into repeatable visual rules across multiple pages or deliverables.",
    outcome: "A cohesive graphic series using consistent grids, color rules, and image treatment.",
    reflection: "The process shaped how I think about design systems, consistency, and the relationship between single screens and larger experiences."
  },
  {
    id: "hs-installation",
    title: "Installation Design",
    category: "Spatial Design",
    time: "High School",
    course: "Experimental Art",
    tools: "Sketching, model making, mixed media",
    image: "assets/work-placeholder.svg",
    summary: "A spatial concept connecting object, viewer movement, and atmosphere.",
    background: "The installation study explored how people encounter meaning through space, scale, material, and movement.",
    outcome: "Concept sketches, model photos, and presentation boards explaining the installation experience.",
    reflection: "It pushed me to think beyond flat images and consider how users physically move through a designed environment."
  },
  {
    id: "hs-competition",
    title: "Competition Project",
    category: "Competition",
    time: "High School",
    course: "Design Competition",
    tools: "Figma, Illustrator, Photoshop",
    image: "assets/work-placeholder.svg",
    summary: "A selected competition work showing research, concept development, and final presentation.",
    background: "This work responded to an external brief and required balancing originality, clarity, and deadline-driven execution.",
    outcome: "A polished competition board with concept explanation, visual assets, and final design proposal.",
    reflection: "Competition work taught me to communicate quickly, make decisions under constraints, and present ideas to unfamiliar audiences."
  }
];

const drawingUnitSections = [
  {
    title: "drawing as description",
    images: [
      "assets/college/drawings/description/Chang, Jing_Description_01.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_02.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_03.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_04.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_04_redo.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_05.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_06.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_07.jpg",
      "assets/college/drawings/description/Chang, Jing_Description_08.jpg"
    ]
  },
  {
    title: "place and space",
    images: [
      "assets/college/drawings/place-space/Jing_Chang_at home still life.jpeg",
      "assets/college/drawings/place-space/Jing_Chang_in class still Life 1.jpeg",
      "assets/college/drawings/place-space/Jing_Chang_in class still Life 2.jpeg",
      "assets/college/drawings/place-space/Jing_Chang_in class still Life 3.jpeg",
      "assets/college/drawings/place-space/Jing_Chang_1 point perspective.jpeg",
      "assets/college/drawings/place-space/Jing_Chang_cut paper.jpg",
      "assets/college/drawings/place-space/Jing_Chang_3 drawings.jpg",
      "assets/college/drawings/place-space/Jing_Chang_3 drawings(2).jpg",
      "assets/college/drawings/place-space/Jing_Chang_3 drawings(3).jpg",
      "assets/college/drawings/place-space/Jing_Chang_in class thumbnails.jpeg",
      "assets/college/drawings/place-space/Jing_Chang_still life thumbnails.jpg",
      "assets/college/drawings/place-space/Jing_Chang_still life thumbnails(2).jpg",
      "assets/college/drawings/place-space/Jing_Chang_still life thumbnails(3).jpg"
    ]
  },
  {
    title: "drawing as invention",
    layout: "invention-feature",
    images: [
      "assets/college/drawings/invention/Chang,Jing_Invention_05.jpg",
      "assets/college/drawings/invention/Chang,Jing_Invention_01.jpg",
      "assets/college/drawings/invention/Chang,Jing_Invention_02.jpg",
      "assets/college/drawings/invention/Chang,Jing_Invention_04.jpg",
      "assets/college/drawings/invention/Chang,Jing_Invention_03.jpg"
    ]
  },
  {
    title: "drawing as story",
    layout: "story-feature",
    images: [
      "assets/college/drawings/story/Jing Chang_5steps.jpg",
      "assets/college/drawings/story/Jing Chang_Fourpanelcomic.jpg",
      "assets/college/drawings/story/Jing Chang_SketchesFourpanelcomic_1.jpg",
      "assets/college/drawings/story/Jing Chang_CharacterSketches_1.jpg",
      "assets/college/drawings/story/Jing Chang_CharacterSketches_2jpg.jpeg",
      "assets/college/drawings/story/Jing Chang_CharacterSketches_3.jpg",
      "assets/college/drawings/story/Jing Chang_timeddrawings_1.jpg",
      "assets/college/drawings/story/Jing Chang_timeddrawings_2.jpg",
      "assets/college/drawings/story/Jing Chang_spontaneousdrawing_1.jpg",
      "assets/college/drawings/story/Jing Chang_spontaneousdrawing_2.jpg",
      "assets/college/drawings/story/Jing Chang_spontaneousdrawing_3.jpg",
      "assets/college/drawings/story/Jing Chang_spontaneousdrawing_4.jpg",
      "assets/college/drawings/story/Jing Chang_spontaneousdrawing_5.jpg"
    ]
  }
];

const collegeProjectGroups = [
  {
    id: "drawings",
    title: "drawings",
    activeArt: "assets/college-drawings-active.png",
    tabLeft: "0%",
    tabWidth: "24%",
    layout: "drawing-units",
    units: drawingUnitSections,
    summary: "Drawing studies, observation, visual invention, and narrative image-making.",
    projects: [
      {
        id: "01",
        title: "01 drawing as descriptions",
        category: "drawings",
        time: "College",
        course: "Drawing Studio",
        tools: "Graphite, charcoal, ink, mixed media",
        image: "assets/school-artwork-1.jpg",
        summary: "A college drawing study focused on describing observed space through line, texture, and tone.",
        background: "This project uses drawing as a system of noticing, translating physical details into a personal visual language.",
        outcome: "A flexible set of drawings that can be expanded with process pages, studies, notes, and installation views.",
        reflection: "The work keeps hand drawing close to my design practice because sketching helps me slow down, test ideas, and see structure.",
        media: [
          { type: "image", src: "assets/school-artwork-1.jpg", alt: "Drawing as descriptions artwork", size: "large" },
          { type: "image", src: "assets/school-artwork-2.png", alt: "Drawing detail", size: "small" },
          { type: "image", src: "assets/school-artwork-3.jpg", alt: "Drawing process", size: "wide" },
          { type: "copy", title: "project note", text: "This gallery is built as an expandable editorial layout. More scans, process photos, GIFs, and written reflections can be added without changing the structure." }
        ]
      },
      {
        id: "02",
        title: "02 place and space",
        category: "drawings",
        time: "College",
        course: "Drawing Studio",
        tools: "Charcoal, graphite, paper",
        image: "assets/school-artwork-4.jpg",
        summary: "A study of spatial rhythm, perspective, and atmosphere through layered mark-making.",
        background: "The work treats space as a sequence rather than a single view, asking how line and shadow guide attention.",
        outcome: "A collection of images arranged by density, scale, and negative space.",
        reflection: "Thinking about place through drawing helps me design interfaces with clearer hierarchy and quieter movement.",
        media: [
          { type: "image", src: "assets/school-artwork-4.jpg", alt: "Place and space artwork", size: "tall" },
          { type: "image", src: "assets/school-artwork-5.jpg", alt: "Space drawing detail", size: "large" },
          { type: "copy", title: "layout note", text: "Different image ratios are intentionally preserved. The gallery should feel like a portfolio spread, not a cropped grid." }
        ]
      },
      {
        id: "03",
        title: "03 drawing as inventions",
        category: "drawings",
        time: "College",
        course: "Drawing Studio",
        tools: "Mixed media",
        image: "assets/school-artwork-6.png",
        summary: "An image-making exercise that turns drawing into a space for speculation and invention.",
        background: "This series begins with observation but moves toward invented forms and associative visual logic.",
        outcome: "A small body of exploratory drawings prepared for future expansion.",
        reflection: "It connects visual art and interaction design through the same question: how can a viewer enter an idea?",
        media: [
          { type: "image", src: "assets/school-artwork-6.png", alt: "Drawing as inventions artwork", size: "wide" },
          { type: "image", src: "assets/work-placeholder.svg", alt: "Future drawing placeholder", size: "small" }
        ]
      },
      {
        id: "04",
        title: "04 drawing as stories",
        category: "drawings",
        time: "College",
        course: "Drawing Studio",
        tools: "Ink, digital editing",
        image: "assets/work-placeholder.svg",
        summary: "A narrative drawing project prepared for future images and process documentation.",
        background: "The project is reserved for story-based drawing work and sequential image experiments.",
        outcome: "Future gallery space for images, text, video, or process notes.",
        reflection: "The layout is intentionally expandable so the project can grow over time.",
        media: [
          { type: "image", src: "assets/work-placeholder.svg", alt: "Drawing as stories placeholder", size: "large" },
          { type: "copy", title: "coming next", text: "Add final scans, process sheets, and written reflection here." }
        ]
      }
    ]
  },
  {
    id: "installations",
    title: "installations",
    activeArt: "assets/college-installations-active.png",
    tabLeft: "24%",
    tabWidth: "37%",
    layout: "single-image",
    singleImage: "assets/college-installations-33d.jpg",
    singleImageAlt: "Installation model documentation",
    summary: "Spatial, physical, and interactive work documented through stills and process images.",
    projects: [
      {
        id: "01",
        title: "01 installation study",
        category: "installations",
        time: "College",
        course: "Installation Studio",
        tools: "Acrylic, paper, electronics, fabrication",
        image: "assets/installation-bound-mind.png",
        summary: "A spatial project page prepared for installation photos, diagrams, prototype notes, and video.",
        background: "This section is designed for physical works that need more than one image size and a flexible rhythm.",
        outcome: "An editorial gallery with large hero images, supporting details, and written context.",
        reflection: "Installation work expands my design practice from screens into space, motion, and the viewer's body.",
        media: [
          { type: "image", src: "assets/installation-bound-mind.png", alt: "Installation documentation", size: "wide" },
          { type: "image", src: "assets/work-placeholder.svg", alt: "Installation detail placeholder", size: "small" },
          { type: "copy", title: "future media", text: "This space can later hold videos, GIFs, prototype diagrams, and longer process notes." }
        ]
      }
    ]
  },
  {
    id: "digital-works",
    title: "digital works",
    activeArtStack: ["assets/college-digital-active.png", "assets/college-works-active.png"],
    tabLeft: "61%",
    tabWidth: "39%",
    layout: "digital-portfolio",
    sourceUrl: "https://changjinge7a7.myportfolio.com/",
    items: [
      {
        title: "Module01 demo",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/1",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/915d5bde-be42-4400-98af-76f47e8d35ec_car_202x158.jpg?h=15d7534c13baf428374cb866165aaada"
      },
      {
        title: "Module01 portrait place",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/project-1",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/d4156781-15b3-47d9-9a68-70c88163c284_rwc_132x0x1534x1200x1534.jpg?h=a7d2fe57d1ba50a5e16c041748e3757e"
      },
      {
        title: "Module02 demo",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/3-raccoon-icons",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/3e85947b-d384-4fcc-bcdd-4739b78c40a9_rwc_0x93x858x670x858.png?h=957c20fa8fba2d7d779f4ca47d04bdfd"
      },
      {
        title: "Module02 9 icons",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/icons",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/c911d860-d9f2-4e0a-8061-ad1559360066_rwc_0x0x739x577x739.jpg?h=80989a027d563f1c053be32a2af18932"
      },
      {
        title: "Module03 demo",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/poster",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/692559fe-fccd-45b9-a950-ded542915944_rwc_0x0x8400x6567x8400.jpg?h=039f6e492279afc1d4ac1ae1aa86bcfe"
      },
      {
        title: "Module03 article design",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/project3",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/a0170892-40cb-46dc-ac30-fcd6d63075e4_rwc_0x0x9600x7505x9600.jpg?h=594e51e0606e18979d54dfe2ec63911c"
      },
      {
        title: "Module04 demo",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/video",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/8dbec283-55c5-4552-8cc5-b6226c6427f3_rwc_0x0x777x608x777.png?h=1cc04e1398c38dea92ccb3d48af9b068"
      },
      {
        title: "Module04 2-3min video",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/module04-2-3min-video",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/84d7a7fc-2560-40c8-a89f-f6bcd0f4cf11_rwc_57x35x1568x1226x1568.png?h=d9017b655a283587d86b5afc76d94d5a"
      },
      {
        title: "Module05 demo",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/module05-demo-videoaudition",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/5c61e6af-2877-4251-8fbb-dee8e4a6cbea_rwc_371x59x1185x926x1185.png?h=45e9afab6a9d229f09f0727638ea1acf"
      },
      {
        title: "Module05 final production",
        date: "2026",
        href: "https://changjinge7a7.myportfolio.com/module05-final-production",
        image: "https://cdn.myportfolio.com/c722c4bd-9b68-4102-91d6-45a30accc3c4/c758a3e9-c079-4838-a5e5-d95c7abd2bd4_rwc_95x0x1747x1366x1747.png?h=fdd07b8adf58cda190eba2a630ad32ed"
      }
    ],
    summary: "Digital interfaces, prototypes, coded studies, and motion experiments.",
    projects: [
      {
        id: "01",
        title: "01 interaction prototype",
        category: "digital works",
        time: "College",
        course: "Digital Studio",
        tools: "Figma, HTML, CSS, JavaScript",
        image: "assets/application-invisible-age.png",
        summary: "A digital project page for interface images, prototype clips, interaction notes, and process media.",
        background: "Digital works often need mixed media, so this layout supports phone screens, web views, video, and text blocks.",
        outcome: "A flexible gallery for product thinking and visual systems.",
        reflection: "Digital work lets me connect visual expression with usability, behavior, and technical implementation.",
        media: [
          { type: "image", src: "assets/application-invisible-age.png", alt: "Digital prototype screens", size: "wide" },
          { type: "image", src: "assets/ui-program-kite-posters.png", alt: "Digital visual system", size: "large" },
          { type: "copy", title: "prototype note", text: "More interactive prototypes, GIFs, and videos can be inserted into this gallery as the project develops." }
        ]
      },
      {
        id: "02",
        title: "02 motion interface",
        category: "digital works",
        time: "College",
        course: "Motion / Digital Media",
        tools: "After Effects, Figma",
        image: "assets/work-placeholder.svg",
        summary: "A reserved project card for motion studies and digital experiments.",
        background: "This entry can later hold video studies and interface transition documentation.",
        outcome: "Future page for animated work.",
        reflection: "Motion helps make interaction feel legible, responsive, and emotionally specific.",
        media: [
          { type: "image", src: "assets/work-placeholder.svg", alt: "Motion study placeholder", size: "large" },
          { type: "copy", title: "coming next", text: "Add short video loops, GIFs, and transition sketches here." }
        ]
      }
    ]
  }
];

const allProjects = [
  ...highSchoolProjects,
  ...collegeProjectGroups.flatMap((group) => group.projects)
];

function playTextType(element) {
  const content = element.querySelector(".text-type__content");
  const text = element.dataset.textType || "";
  const speed = Number(element.dataset.typingSpeed || 70);
  const initialDelay = Number(element.dataset.initialDelay || 0);
  const previousTimer = textTypeTimers.get(element);

  if (!content) return;
  if (previousTimer) {
    window.clearTimeout(previousTimer);
  }

  content.textContent = "";
  let index = 0;

  function typeNextCharacter() {
    content.textContent = text.slice(0, index);
    if (index > text.length) {
      textTypeTimers.delete(element);
      return;
    }
    index += 1;
    textTypeTimers.set(element, window.setTimeout(typeNextCharacter, speed));
  }

  textTypeTimers.set(element, window.setTimeout(typeNextCharacter, initialDelay));
}

function initializeTextType() {
  textTypeElements.forEach((element) => playTextType(element));
}

function replayProfileIntro() {
  if (window.location.hash !== "#profile") return;

  document.querySelectorAll("#profile [data-text-type]").forEach((element) => playTextType(element));

  const profilePhoto = document.querySelector("#profile .profile-photo-circle");
  if (profilePhoto) {
    profilePhoto.style.animation = "none";
    void profilePhoto.offsetHeight;
    profilePhoto.style.animation = "";
  }
}

function replayContactIntro() {
  if (window.location.hash !== "#contact") return;
  document.querySelectorAll("#contact [data-text-type]").forEach((element) => playTextType(element));
}

function isHomeHash() {
  return !window.location.hash || window.location.hash === "#home";
}

function getSectionHash(hash = window.location.hash) {
  if (hash.startsWith("#college")) return "#college";
  return hash || "#home";
}

function updateHomeLock() {
  const lock = isHomeHash();
  const sectionHash = getSectionHash();
  const cleanSection = ["#profile", "#high-school", "#college", "#contact"].includes(sectionHash);
  document.body.classList.toggle("home-locked", lock);
  document.body.classList.toggle("page-locked", cleanSection);
  document.body.classList.toggle("clean-section-active", cleanSection);
  if (lock) {
    folderLinks.forEach((link) => link.classList.remove("open"));
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
  if (!lock) {
    const target = document.querySelector(sectionHash);
    if (target) {
      const alignTarget = () => {
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, left: 0, behavior: "auto" });
      };
      window.requestAnimationFrame(alignTarget);
      window.setTimeout(alignTarget, 80);
    }
  }
}

function updatePillNavState() {
  const activeHash = getSectionHash();
  pillNavLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === activeHash);
  });
  mobileNavLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === activeHash);
  });
}

function initializeHomeTrail() {
  if (!homeTrailLayer) return;

  let lastPoint = null;
  let lastTime = 0;

  window.addEventListener("pointermove", (event) => {
    if (!document.body.classList.contains("home-locked")) return;

    const now = performance.now();
    if (now - lastTime < 28) return;

    const layerRect = homeTrailLayer.getBoundingClientRect();
    const currentPoint = {
      x: event.clientX - layerRect.left,
      y: event.clientY - layerRect.top
    };

    if (lastPoint) {
      const dx = currentPoint.x - lastPoint.x;
      const dy = currentPoint.y - lastPoint.y;
      const length = Math.min(48, Math.hypot(dx, dy));

      if (length > 6) {
        const mark = document.createElement("span");
        mark.className = "home-trail-mark";
        mark.style.left = `${lastPoint.x}px`;
        mark.style.top = `${lastPoint.y}px`;
        mark.style.width = `${length}px`;
        mark.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        homeTrailLayer.append(mark);
        window.setTimeout(() => mark.remove(), 900);
      }
    }

    lastPoint = currentPoint;
    lastTime = now;
  });

  window.addEventListener("pointerleave", () => {
    lastPoint = null;
  });
}

function initializeHomeStars() {
  if (!homeStarsLayer) return;

  const starImages = Array.from({ length: 6 }, (_, index) => `assets/home-cats/star-${index + 1}.png`);
  const activeStars = new Set();

  function clearStars() {
    activeStars.forEach((star) => star.remove());
    activeStars.clear();
  }

  function spawnStar() {
    if (!document.body.classList.contains("home-locked")) {
      clearStars();
      return;
    }

    if (activeStars.size >= 4) return;

    const star = document.createElement("span");
    const image = starImages[Math.floor(Math.random() * starImages.length)];
    const size = 14 + Math.random() * 22;
    const layerRect = homeStarsLayer.getBoundingClientRect();
    const topZone = Math.random() < 0.66;
    const x = layerRect.width * (0.04 + Math.random() * 0.92);
    const y = topZone
      ? layerRect.height * (0.04 + Math.random() * 0.16)
      : layerRect.height * (0.9 + Math.random() * 0.07);

    const rotation = -24 + Math.random() * 48;
    const opacity = 0.48 + Math.random() * 0.42;

    star.className = "home-star";
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.setProperty("--star-image", `url("${image}")`);
    star.style.setProperty("--star-size", `${size}px`);
    star.style.setProperty("--star-rotation", `${rotation}deg`);
    star.style.setProperty("--star-opacity", opacity.toFixed(2));

    activeStars.add(star);
    homeStarsLayer.append(star);

    window.setTimeout(() => {
      star.remove();
      activeStars.delete(star);
    }, 5800);
  }

  window.setInterval(spawnStar, 1300);
  window.addEventListener("hashchange", () => {
    if (!document.body.classList.contains("home-locked")) clearStars();
  });
}

function blockHomeScroll(event) {
  const shouldLock = document.body.classList.contains("home-locked") || document.body.classList.contains("page-locked");
  if (!shouldLock) return;

  const pointTarget =
    typeof event.clientX === "number" && typeof event.clientY === "number"
      ? document.elementFromPoint(event.clientX, event.clientY)
      : null;
  const scrollTarget =
    event.target?.closest?.(".hs-folder-list, .hs-detail, .hs-description, .college-section, .contact, .case-content") ||
    pointTarget?.closest?.(".hs-folder-list, .hs-detail, .hs-description, .college-section, .contact, .case-content");

  if (scrollTarget && document.body.classList.contains("page-locked")) {
    return;
  }

  event.preventDefault();
}

window.addEventListener("hashchange", updateHomeLock);
window.addEventListener("hashchange", updatePillNavState);
window.addEventListener("hashchange", replayProfileIntro);
window.addEventListener("hashchange", replayContactIntro);
window.addEventListener("hashchange", renderCollegeWorkspace);
window.addEventListener("resize", () => {
  if (getSectionHash() === "#college") {
    renderCollegeWorkspace();
  }
});
window.addEventListener("wheel", blockHomeScroll, { passive: false });
window.addEventListener("touchmove", blockHomeScroll, { passive: false });
window.addEventListener("keydown", (event) => {
  const blockedKeys = ["ArrowDown", "PageDown", " ", "End"];
  const shouldLock = document.body.classList.contains("home-locked") || document.body.classList.contains("page-locked");
  if (
    shouldLock &&
    blockedKeys.includes(event.key) &&
    !event.target?.closest?.(".hs-folder-list, .hs-detail, .hs-description, .college-section, .contact, .case-content")
  ) {
    event.preventDefault();
  }
});

function initializeFolders() {
  folderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      folderLinks.forEach((item) => {
        if (item !== link) item.classList.remove("open");
      });
      link.classList.add("open");

      window.setTimeout(() => {
        window.location.hash = link.getAttribute("href");
      }, 360);
    });

    link.querySelectorAll(".paper").forEach((paper) => {
      paper.addEventListener("pointermove", (event) => {
        if (!link.classList.contains("open")) return;
        const rect = paper.getBoundingClientRect();
        const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.12;
        const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.12;
        paper.style.setProperty("--paper-x", `${offsetX.toFixed(1)}px`);
        paper.style.setProperty("--paper-y", `${offsetY.toFixed(1)}px`);
      });

      paper.addEventListener("pointerleave", () => {
        paper.style.removeProperty("--paper-x");
        paper.style.removeProperty("--paper-y");
      });
    });
  });
}

function initializePillNav() {
  pillMenuButtons.forEach((button) => {
    const container = button.closest(".page-tabs");
    const menu = container?.querySelector("[data-pill-mobile-menu]");
    if (!menu) return;

    button.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("open");
      menu.classList.toggle("open", isOpen);
      button.classList.toggle("open", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        button.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      });
    });
  });
}

function showHighSchoolPanel(id) {
  hsFolders.forEach((folder) => {
    folder.classList.toggle("active", folder.dataset.hsCategory === id);
  });
  hsPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.hsPanel === id);
  });
}

function initializeHighSchoolPage() {
  document.querySelectorAll(".hs-folder-list, .hs-detail, .hs-description").forEach((region) => {
    region.addEventListener("wheel", (event) => event.stopPropagation(), { passive: true });
    region.addEventListener("touchmove", (event) => event.stopPropagation(), { passive: true });
  });

  hsFolders.forEach((folder) => {
    const show = () => showHighSchoolPanel(folder.dataset.hsCategory);
    folder.addEventListener("mouseenter", show);
    folder.addEventListener("focus", show);
    folder.addEventListener("click", show);
  });

  const schoolArtworks = [
    {
      title: "Portrait",
      material: "Oil pastel",
      time: "2023.10",
      image: "assets/school-artwork-1.jpg",
      info:
        "This is a self-portrait. Inspired by Zinaida Serebriakova’s artwork At the Dressing Table, I utilized color and composition to evoke nostalgia for my childhood in this painting. The interplay of warm and cool colors creates a contrast between reality and memory."
    },
    {
      title: "Levels in class",
      material: "Screws, clay, nuts",
      time: "2023.12",
      image: "assets/school-artwork-2.png",
      info:
        "This is an installation in which I use screws and clay as the primary medium to explore the severity of stratification in today's society. Some of the nails can break through the clay, while some nuts are trapped in the clay, symbolizing the upper and lower classes. The structural design of this piece is directly inspired by Peter Root’s Ephemicropolis, a renowned work that employs three distinct compositional methods to represent the various classes in society."
    },
    {
      title: "Marine Fantasy",
      material: "Acrylic",
      time: "2024.02",
      image: "assets/school-artwork-3.jpg",
      info:
        "This painting references Giorgio de Chirico's The Two Masks. It uses surrealistic compositional techniques, such as color contrasts, to create an irregular perspective effect, enhancing the work's abstract and mysterious feeling. Through the interaction between the marine elements and the human model, the work demonstrates the theme of harmonious coexistence between humankind and nature."
    },
    {
      title: "Prometheus stole the fire",
      material: "Digital painting",
      time: "2024.04",
      image: "assets/school-artwork-4.jpg",
      info:
        "This comic focuses on the story of Prometheus stealing fire, with a drawing style inspired by Frank Miller’s Sin City. I applied black-and-white contrast to emphasize the character’s lines and enhance the dramatic effect."
    },
    {
      title: "Women in make-up",
      material: "Acrylic",
      time: "2024.06",
      image: "assets/school-artwork-5.jpg",
      info:
        "In this painting, I drew inspiration from Eyre Crowe’s Slaves Waiting for Sale and the daily lives of local prostitutes in India. Through this work, I aim to convey my empathy for these women and raise awareness about their experiences in contemporary society."
    },
    {
      title: "Rise up, starving slaves",
      material: "Woodblock prints",
      time: "2024.07",
      image: "assets/school-artwork-6.png",
      info:
        "I analyzed and got inspired by Li Hua's work for this painting. The novel materials exposed me to a different form of art. This piece aims to depict the enslaved individuals who rose in revolt, and the movement and expression of the characters particularly struck me."
    }
  ];

  const artworkStack = document.querySelector(".artwork-stack");
  const artworkDescription = document.querySelector("[data-artwork-description]");
  const cardClasses = ["front", "middle-right", "back-right", "hidden-card", "back-left", "middle-left"];
  let carouselIndex = 0;
  let descriptionFadeTimer;

  if (artworkStack) {
    artworkStack.innerHTML = schoolArtworks
      .map(
        (artwork, index) => `
          <div class="art-card" data-artwork-index="${index}">
            <img src="${artwork.image}" alt="${artwork.title}" />
          </div>
        `
      )
      .join("");
  }

  const cards = [...document.querySelectorAll(".artwork-stack .art-card")];

  function renderArtworkDescription(animate = false) {
    const activeArtwork = schoolArtworks[carouselIndex];
    if (!artworkDescription) return;

    const updateContent = () => {
      artworkDescription.innerHTML = `
        <p class="poster-title">${activeArtwork.title}</p>
        <p>${activeArtwork.material}</p>
        <p>${activeArtwork.time}</p>
        <p>${activeArtwork.info}</p>
      `;
      artworkDescription.classList.remove("is-fading");
    };

    window.clearTimeout(descriptionFadeTimer);
    if (animate) {
      artworkDescription.classList.add("is-fading");
      descriptionFadeTimer = window.setTimeout(updateContent, 180);
    } else {
      updateContent();
    }
  }

  function renderCarousel(animateDescription = false) {
    cards.forEach((card, index) => {
      card.classList.remove("front", "middle-right", "back-right", "hidden-card", "back-left", "middle-left");
      const relativePosition = (index - carouselIndex + schoolArtworks.length) % schoolArtworks.length;
      card.classList.add(cardClasses[relativePosition] || "hidden-card");
    });

    renderArtworkDescription(animateDescription);
  }

  renderCarousel();

  document.addEventListener("keydown", (event) => {
    const isArtworkPanelActive = document.querySelector('[data-hs-panel="artworks"]')?.classList.contains("active");
    const isHighSchoolPage = location.hash === "#high-school";
    if (!isHighSchoolPage || !isArtworkPanelActive || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    carouselIndex += event.key === "ArrowRight" ? 1 : -1;
    carouselIndex = (carouselIndex + schoolArtworks.length) % schoolArtworks.length;
    renderCarousel(true);
  });
}

initializeTextType();
initializeHomeTrail();
initializeHomeStars();
initializePillNav();
initializeFolders();
initializeHighSchoolPage();
updateHomeLock();
updatePillNavState();

function updateHeaderVisibility() {
  document.body.classList.toggle("show-site-header", window.scrollY > window.innerHeight * 0.7);
}

window.addEventListener("scroll", updateHeaderVisibility, { passive: true });
updateHeaderVisibility();

function createCrumbs(item) {
  item.querySelectorAll(".crumb").forEach((crumb) => crumb.remove());

  for (let index = 0; index < 6; index += 1) {
    const crumb = document.createElement("span");
    crumb.className = "crumb";
    crumb.style.left = `${58 + Math.random() * 28}%`;
    crumb.style.top = `${48 + Math.random() * 18}%`;
    crumb.style.setProperty("--crumb-x", `${Math.random() * 80 - 40}px`);
    crumb.style.animationDelay = `${index * 34}ms`;
    item.append(crumb);
    window.setTimeout(() => crumb.remove(), 900);
  }
}

document.querySelectorAll("[data-bite-nav]").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    item.classList.remove("is-bitten");
    void item.offsetWidth;
    item.classList.add("is-bitten");
    createCrumbs(item);

    window.setTimeout(() => {
      window.location.hash = item.getAttribute("href");
    }, 360);
  });
});

function squeezeName(event) {
  sketchLetters.forEach((letter) => {
    const box = letter.getBoundingClientRect();
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;
    const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);
    const influence = Math.max(0, 1 - distance / 190);
    letter.style.setProperty("--squeeze", (1 - influence * 0.34).toFixed(3));
    letter.style.setProperty("--lift", `${(-influence * 8).toFixed(1)}px`);
  });
}

function resetNameSqueeze() {
  sketchLetters.forEach((letter) => {
    letter.style.removeProperty("--squeeze");
    letter.style.removeProperty("--lift");
  });
}

sketchHome?.addEventListener("pointermove", squeezeName);
sketchHome?.addEventListener("pointerleave", resetNameSqueeze);

const butterflyState = butterflies.map((node, index) => ({
  node,
  x: [0.48, 0.07, 0.73][index] * window.innerWidth,
  y: [0.34, 0.72, 0.78][index] * window.innerHeight,
  phase: index * 2.1,
  speed: [0.00018, 0.00015, 0.00013][index],
  radiusX: [120, 90, 105][index],
  radiusY: [58, 82, 46][index],
  trail: []
}));

function resizeTrailCanvas() {
  if (!trailCanvas || !trailContext) return;
  const ratio = window.devicePixelRatio || 1;
  const box = sketchHome.getBoundingClientRect();
  trailCanvas.width = Math.max(1, Math.floor(box.width * ratio));
  trailCanvas.height = Math.max(1, Math.floor(box.height * ratio));
  trailCanvas.style.width = `${box.width}px`;
  trailCanvas.style.height = `${box.height}px`;
  trailContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeTrailCanvas);
resizeTrailCanvas();

function animateButterflies(time) {
  if (!sketchHome || !trailCanvas || !trailContext) return;

  const homeBox = sketchHome.getBoundingClientRect();
  trailContext.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
  trailContext.lineWidth = 3;
  trailContext.lineCap = "round";
  trailContext.setLineDash([8, 13]);

  butterflyState.forEach((item, index) => {
    const t = time * item.speed + item.phase;
    const baseX = [0.48, 0.08, 0.73][index] * homeBox.width;
    const baseY = [0.34, 0.72, 0.78][index] * homeBox.height;
    const nextX = baseX + Math.cos(t) * item.radiusX + Math.sin(t * 0.52) * 46;
    const nextY = baseY + Math.sin(t * 0.8) * item.radiusY + Math.cos(t * 0.4) * 28;
    const rotation = Math.sin(t * 1.4) * 14;

    item.node.style.setProperty("--x", `${nextX}px`);
    item.node.style.setProperty("--y", `${nextY}px`);
    item.node.style.setProperty("--r", `${rotation}deg`);

    item.trail.push({ x: nextX + item.node.offsetWidth * 0.42, y: nextY + item.node.offsetHeight * 0.45, age: 0 });
    item.trail = item.trail
      .map((point) => ({ ...point, age: point.age + 1 }))
      .filter((point) => point.age < 60)
      .slice(-26);

    for (let pointIndex = 1; pointIndex < item.trail.length; pointIndex += 1) {
      const previous = item.trail[pointIndex - 1];
      const current = item.trail[pointIndex];
      const alpha = Math.max(0, 1 - current.age / 60) * 0.58;
      trailContext.strokeStyle = `rgba(32, 31, 29, ${alpha})`;
      trailContext.beginPath();
      trailContext.moveTo(previous.x, previous.y);
      trailContext.lineTo(current.x, current.y);
      trailContext.stroke();
    }
  });

  requestAnimationFrame(animateButterflies);
}

if (butterflyState.length) requestAnimationFrame(animateButterflies);

function createProjectCard(project) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "project-card reveal";
  card.dataset.projectId = project.id;
  card.innerHTML = `
    <img src="${project.image}" alt="${project.title} preview" />
    <div class="card-copy">
      <span>${project.category}</span>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
    </div>
  `;
  card.addEventListener("click", () => openCaseStudy(project.id));
  return card;
}

function renderHighSchoolProjects() {
  if (!highSchoolGallery) return;
  highSchoolProjects.forEach((project) => {
    highSchoolGallery.append(createProjectCard(project));
  });
}

function parseCollegeHash() {
  const parts = window.location.hash.replace(/^#/, "").split("/");
  if (parts[0] !== "college") return { groupId: "drawings", projectId: null };
  return {
    groupId: parts[1] || "drawings",
    projectId: parts[2] || null
  };
}

function getCollegeGroup(groupId) {
  return collegeProjectGroups.find((group) => group.id === groupId) || collegeProjectGroups[0];
}

function getCollegeProject(groupId, projectId) {
  const group = getCollegeGroup(groupId);
  return group.projects.find((project) => project.id === projectId) || null;
}

function renderCollegeTabs(activeGroup) {
  return `
    <div class="college-tabs-block">
      <div class="college-text-tabs" role="tablist" aria-label="College project categories">
        ${collegeProjectGroups
          .map((group) => {
            const hasActiveArt = group.id === activeGroup.id && (group.activeArt || group.activeArtStack);
            return `
              <button
                class="college-text-tab${group.id === activeGroup.id ? " active" : ""}${hasActiveArt ? " inverted" : ""}${group.activeArtStack ? " stacked-art" : ""}"
                type="button"
                role="tab"
                aria-selected="${group.id === activeGroup.id}"
                data-college-tab="${group.id}"
              >
                <span class="college-tab-word">${group.title}</span>
                ${
                  group.id === activeGroup.id && group.activeArtStack
                    ? `<span class="college-tab-active-art-stack" aria-hidden="true">${group.activeArtStack
                        .map((src) => `<img src="${src}" alt="">`)
                        .join("")}</span>`
                    : hasActiveArt
                    ? `<img class="college-tab-active-art" src="${group.activeArt}" alt="" aria-hidden="true">`
                    : ""
                }
              </button>
            `;
          })
          .join("")}
      </div>
      ${
        activeGroup.id === "drawings"
          ? '<p class="college-tab-meta">charcoals, conté, pencils, pens, paper<br>2025.8-2025.12</p>'
          : ""
      }
    </div>
  `;
}

function renderCollegeIndex(activeGroup) {
  if (activeGroup.layout === "drawing-units") {
    return renderDrawingUnits(activeGroup.units);
  }

  if (activeGroup.layout === "single-image") {
    return `
      <figure class="college-single-image">
        <img src="${activeGroup.singleImage}" alt="${activeGroup.singleImageAlt}" loading="eager" />
      </figure>
    `;
  }

  if (activeGroup.layout === "digital-portfolio") {
    return `
      <div class="digital-portfolio">
        <a class="digital-source-link" href="${activeGroup.sourceUrl}" target="_blank" rel="noopener noreferrer">
          ${activeGroup.sourceUrl}
        </a>
        <div class="digital-portfolio-grid">
          ${activeGroup.items
            .map(
              (item) => `
                <a class="digital-portfolio-card" href="${item.href}" target="_blank" rel="noopener noreferrer">
                  <img src="${item.image}" alt="${item.title}" loading="lazy" />
                  <span class="digital-card-title">${item.title}</span>
                  <span class="digital-card-date">${item.date}</span>
                </a>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  return `
    <div class="college-image-grid">
      ${activeGroup.projects
        .map(
          (project) => `
            <button class="college-image-card" type="button" data-lightbox-src="${project.image}" data-lightbox-alt="${project.title}">
              <img src="${project.image}" alt="${project.title} preview" loading="lazy" />
              <span>${project.title}</span>
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function renderDrawingUnits(units) {
  return `
    <div class="drawing-unit-gallery">
      ${units
        .map(
          (unit) => `
            <section class="drawing-unit ${unit.layout || ""}">
              <h3>${unit.title}</h3>
              <div class="drawing-unit-masonry">
                ${unit.images
                  .map(
                    (image, index) => `
                      <figure class="drawing-unit-image ${unit.layout || ""}-${index + 1}">
                        <button type="button" data-lightbox-src="${encodeURI(image)}" data-lightbox-alt="${unit.title} work ${index + 1}">
                          <img src="${encodeURI(image)}" alt="${unit.title} work ${index + 1}" loading="lazy" />
                        </button>
                      </figure>
                    `
                  )
                  .join("")}
              </div>
            </section>
          `
        )
        .join("")}
    </div>
  `;
}

function ensureCollegeLightbox() {
  if (collegeLightbox) return collegeLightbox;

  collegeLightbox = document.createElement("div");
  collegeLightbox.className = "college-lightbox";
  collegeLightbox.setAttribute("aria-hidden", "true");
  collegeLightbox.innerHTML = `
    <button class="college-lightbox-backdrop" type="button" aria-label="Close image preview"></button>
    <figure class="college-lightbox-frame">
      <button class="college-lightbox-close" type="button" aria-label="Close image preview">×</button>
      <img src="" alt="" />
    </figure>
  `;
  document.body.append(collegeLightbox);

  collegeLightbox.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", closeCollegeLightbox);
  });

  return collegeLightbox;
}

function openCollegeLightbox(src, alt) {
  const lightbox = ensureCollegeLightbox();
  const image = lightbox.querySelector("img");
  image.src = src;
  image.alt = alt || "College project image";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("dialog-lock");
}

function closeCollegeLightbox() {
  if (!collegeLightbox) return;
  collegeLightbox.classList.remove("open");
  collegeLightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("dialog-lock");
}

function renderArtworkGallery(project) {
  return `
    <div class="artwork-gallery">
      ${project.media
        .map((item) => {
          if (item.type === "copy") {
            return `
              <article class="artwork-gallery-copy">
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </article>
            `;
          }
          if (item.type === "video") {
            return `
              <figure class="artwork-gallery-item ${item.size || "large"}">
                <video src="${item.src}" controls muted loop playsinline></video>
              </figure>
            `;
          }
          return `
            <figure class="artwork-gallery-item ${item.size || "large"}">
              <img src="${item.src}" alt="${item.alt || project.title}" />
            </figure>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderCollegeDetail(activeGroup, project) {
  if (!project) return renderCollegeIndex(activeGroup);
  return `
    <div class="college-detail">
      <aside class="detail-sidebar" aria-label="Project detail navigation">
        <h2>${project.title.replace(/^\d+\s*/, "")}</h2>
        <button class="detail-back" type="button" data-college-back aria-label="Back to college projects">➜</button>
      </aside>
      <section class="college-detail-artwork" aria-label="${project.title}">
        ${renderArtworkGallery(project)}
      </section>
    </div>
  `;
}

function renderCollegeWorkspace() {
  if (!collegeWorkspace) return;
  const { groupId } = parseCollegeHash();
  const activeGroup = getCollegeGroup(groupId);

  collegeWorkspace.innerHTML = `
    <section class="college-browser">
      ${renderCollegeTabs(activeGroup)}
      <div class="college-browser-body">
        ${renderCollegeIndex(activeGroup)}
      </div>
    </section>
  `;

  collegeVisualGroupId = activeGroup.id;

  collegeWorkspace.querySelectorAll("[data-college-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.hash = `#college/${button.dataset.collegeTab}`;
    });
  });

  collegeWorkspace.querySelectorAll("[data-lightbox-src]").forEach((button) => {
    button.addEventListener("click", () => {
      openCollegeLightbox(button.dataset.lightboxSrc, button.dataset.lightboxAlt);
    });
  });

  collegeWorkspace.querySelector("[data-college-back]")?.addEventListener("click", () => {
    window.location.hash = `#college/${activeGroup.id}`;
  });
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCollegeLightbox();
  }
});

function openCaseStudy(projectId) {
  const project = allProjects.find((item) => item.id === projectId);
  if (!project) return;

  caseDialog.querySelector("[data-case-image]").src = project.image;
  caseDialog.querySelector("[data-case-image]").alt = `${project.title} preview`;
  caseDialog.querySelector("[data-case-category]").textContent = project.category;
  caseDialog.querySelector("[data-case-title]").textContent = project.title;
  caseDialog.querySelector("[data-case-time]").textContent = project.time;
  caseDialog.querySelector("[data-case-course]").textContent = project.course;
  caseDialog.querySelector("[data-case-tools]").textContent = project.tools;
  caseDialog.querySelector("[data-case-background]").textContent = project.background;
  caseDialog.querySelector("[data-case-outcome]").textContent = project.outcome;
  caseDialog.querySelector("[data-case-reflection]").textContent = project.reflection;

  if (supportsNativeDialog) {
    caseDialog.showModal();
  } else {
    caseDialog.setAttribute("open", "");
    caseDialog.classList.add("fallback-open");
    document.body.classList.add("dialog-lock");
  }
}

function closeCaseStudy() {
  if (supportsNativeDialog) {
    caseDialog.close();
  } else {
    caseDialog.removeAttribute("open");
    caseDialog.classList.remove("fallback-open");
    document.body.classList.remove("dialog-lock");
  }
}

document.querySelectorAll("[data-project-id]").forEach((button) => {
  button.addEventListener("click", () => openCaseStudy(button.dataset.projectId));
});

document.querySelector("[data-close-dialog]").addEventListener("click", () => {
  closeCaseStudy();
});

caseDialog.addEventListener("click", (event) => {
  if (event.target === caseDialog) closeCaseStudy();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && caseDialog.hasAttribute("open")) closeCaseStudy();
});

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
);

document.querySelectorAll("main > section[id]").forEach((section) => navObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

function observeRevealItems() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((item) => revealObserver.observe(item));
}

function readStoredNotes() {
  try {
    const notes = JSON.parse(localStorage.getItem(noteStorageKey) || "[]");
    return Array.isArray(notes) ? notes : [];
  } catch {
    return [];
  }
}

function saveStoredNotes(notes) {
  try {
    localStorage.setItem(noteStorageKey, JSON.stringify(notes));
  } catch {
    // Notes still render for the current interaction even if storage is unavailable.
  }
}

function createContactNote(message) {
  const rotation = Math.round((Math.random() * 30 - 15) * 10) / 10;
  const x = Math.round((18 + Math.random() * 64) * 10) / 10;
  const y = Math.round((78 + Math.random() * 18) * 10) / 10;
  const size = Math.round((1.05 + Math.random() * 2.45) * 100) / 100;
  const duration = Math.round((1.35 + Math.random() * 0.9) * 100) / 100;
  return {
    id: Date.now(),
    message,
    rotation,
    x,
    y,
    size,
    duration
  };
}

function getNoteMetrics(note) {
  const wallRect = noteWall?.getBoundingClientRect();
  const wallWidth = wallRect?.width || window.innerWidth || 1280;
  const remSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const fontSize = note.size * remSize;
  const messageLength = [...note.message].length;
  const rawWidth = Math.max(fontSize * 2.4, messageLength * fontSize * 0.62);
  const estimatedWidth = Math.min(wallWidth - 40, rawWidth);
  const estimatedLines = Math.max(1, Math.ceil(rawWidth / Math.max(1, wallWidth - 40)));
  const estimatedHeight = Math.max(fontSize, estimatedLines * fontSize * 1.08);

  return {
    width: estimatedWidth,
    height: estimatedHeight
  };
}

function findBottomRowSlot(row, desiredLeft, width, wallWidth) {
  const padding = 20;
  const gap = 20;
  const maxLeft = Math.max(padding, wallWidth - width - padding);
  const boundedDesired = Math.min(Math.max(desiredLeft, padding), maxLeft);
  const candidates = [boundedDesired, padding, maxLeft];

  row.intervals.forEach((interval) => {
    candidates.push(interval.end + gap);
    candidates.push(interval.start - width - gap);
  });

  return candidates
    .map((left) => Math.round(Math.min(Math.max(left, padding), maxLeft)))
    .filter((left, index, list) => list.indexOf(left) === index)
    .filter((left) => row.intervals.every((interval) => left + width + gap <= interval.start || left >= interval.end + gap))
    .sort((a, b) => Math.abs(a - boundedDesired) - Math.abs(b - boundedDesired))[0];
}

function layoutContactNotes(notes) {
  const wallRect = noteWall?.getBoundingClientRect();
  const wallWidth = wallRect?.width || window.innerWidth || 1280;
  const wallHeight = wallRect?.height || window.innerHeight || 800;
  const bandTop = Math.round(wallHeight * 0.74);
  const bottomPadding = 10;
  const rowGap = 12;
  const rows = [];
  const placements = [];

  notes.forEach((note) => {
    const metrics = getNoteMetrics(note);
    const desiredLeft = (note.x / 100) * wallWidth - metrics.width / 2;
    let targetRow = null;
    let rowIndex = 0;
    let left = null;

    for (let index = 0; index < rows.length; index += 1) {
      const row = rows[index];
      left = findBottomRowSlot(row, desiredLeft, metrics.width, wallWidth);
      if (Number.isFinite(left)) {
        targetRow = row;
        rowIndex = index;
        break;
      }
    }

    if (!targetRow) {
      targetRow = { intervals: [], height: 0 };
      rows.push(targetRow);
      rowIndex = rows.length - 1;
      left = findBottomRowSlot(targetRow, desiredLeft, metrics.width, wallWidth);
    }

    targetRow.height = Math.max(targetRow.height, metrics.height);
    targetRow.intervals.push({ start: left, end: left + metrics.width });
    targetRow.intervals.sort((a, b) => a.start - b.start);

    placements.push({
      note,
      metrics,
      rowIndex,
      x: Math.round(left),
      y: 0
    });
  });

  const rowOffsets = rows.map((_, index) =>
    rows.slice(0, index).reduce((sum, row) => sum + row.height + rowGap, 0)
  );

  return placements.map((placement) => ({
    ...placement,
    y: Math.round(Math.max(bandTop, wallHeight - bottomPadding - rowOffsets[placement.rowIndex] - placement.metrics.height))
  }));
}

function normalizeContactNote(note) {
  return {
    id: note.id || Date.now() + Math.random(),
    message: String(note.message || "").trim(),
    rotation: Number.isFinite(note.rotation) ? note.rotation : 0,
    x: Number.isFinite(note.x) ? note.x : 50,
    y: Number.isFinite(note.y) ? note.y : 76,
    size: Number.isFinite(note.size) ? note.size : 2,
    duration: Number.isFinite(note.duration) ? note.duration : 1.8
  };
}

function renderContactNotes(animatedId = null) {
  if (!noteWall) return;
  const notes = contactNotes.map(normalizeContactNote).filter((note) => note.message);
  const noteLayouts = layoutContactNotes(notes);

  noteWall.innerHTML = noteLayouts
    .map(({ note, x, y }) => {
      return `
        <span
          class="falling-note${note.id === animatedId ? " is-new" : ""}"
          style="--note-x: ${x}px; --note-y: ${y}px; --note-rotation: ${note.rotation}deg; --note-size: ${note.size}rem; --note-duration: ${note.duration}s;"
        >
          ${escapeHtml(note.message)}
        </span>
      `;
    })
    .join("");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

noteForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = noteInput.value.trim();
  if (!message) return;

  const note = createContactNote(message);
  contactNotes = [...contactNotes.map(normalizeContactNote), note].slice(-44);
  saveStoredNotes(contactNotes);
  noteInput.value = "";
  renderContactNotes(note.id);
});

noteInput?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  noteForm?.requestSubmit();
});

renderHighSchoolProjects();
renderCollegeWorkspace();
contactNotes = readStoredNotes();
renderContactNotes();
observeRevealItems();
