import bananaPalaceImg from "../assets/projects/banana-palace.webp";
import bunIntendedImg from "../assets/projects/bun-intended.webp";
import campusEatsImg from "../assets/projects/campus-eats.webp";
import developerPortfolioImg from "../assets/projects/developer-portfolio.webp";
import dragonsLedgerImg from "../assets/projects/dragons-ledger.webp";
import dreamAchieverImg from "../assets/projects/dream-achiever.webp";
import modernCvImg from "../assets/projects/modern-cv.webp";
import orbitImg from "../assets/projects/orbit.webp";
import purrfectPawsImg from "../assets/projects/purrfect-paws-predictor.webp";
import rpsBattleArenaImg from "../assets/projects/rps-battle-arena.webp";
import strawberryLoversImg from "../assets/projects/strawberry-lovers.webp";
import weightliftingCalculatorImg from "../assets/projects/weightlifting-calculator.webp";

// All projects, newest first. `featured` marks the one shown on the Home page
// (only one project should have it). The screenshots are 900x533 WebP images
// of the site on several devices. `liveUrl` and `repoUrl` are optional: leave
// one out for a project that is not deployed or has a private repository.
// `tech` is everything shown on the card and the detail page. `filters` is the
// part of it that becomes a chip in "Filter by technology", so every name in
// `filters` must also be in `tech` (a test checks this).
export const projects = [
  {
    slug: "orbit",
    title: "Orbit",
    year: 2026,
    type: "Lexicon – C# final project",
    featured: false,
    summary:
      "Flashcard web app that plans your reviews for you, based on the science of forgetting. Cards travel outwards through six orbits, and you get a daily mission sized to how much you add.",
    description: [
      "A flashcard web app that decides when you see each card again. You write a question and its answer, and every right answer sends the card one orbit further out, from the Launch Pad (1 day) to Jupiter (3 months). A wrong answer pulls it back one orbit. A card answered correctly at Jupiter becomes a star in your Constellation. Every day you get a mission sized to how many cards you add, so the workload never piles up.",
      "Built as my solo final project (3 weeks) of the C# / .NET full-stack course at Lexicon. The scheduling rules are pure C# and covered by 883 xUnit tests. The server checks every answer, and the app is available in English and Swedish, in dark and light mode. Anyone can try it with one click through a demo account. The source code is in a private repository.",
    ],
    highlights: [
      "Scheduler based on a modified Leitner system and the spacing effect",
      "Daily mission sized to how many cards you add, with no backlog counter",
      "Try the demo: a filled-in account with one click, no sign-up",
      "Admin dashboard, and a password reset link that works once",
      "English and Swedish, dark and light mode, WCAG AA contrast",
      "883 xUnit tests, a fake clock and OWASP-based security",
    ],
    tech: [
      "C#",
      ".NET",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "SQL Server",
      "Bootstrap",
      "xUnit",
      "Azure",
    ],
    filters: ["C#", ".NET"],
    image: orbitImg,
    imageAlt:
      "Orbit on a monitor, laptop, tablet and phone, showing the dashboard with today's mission",
    liveUrl:
      "https://orbit-h5g8baetb2dta8gq.swedencentral-01.azurewebsites.net/",
  },
  {
    slug: "campus-eats",
    title: "Campus Eats",
    year: 2026,
    type: "Lexicon – Group project",
    featured: false,
    summary:
      "Food delivery site for students at Malmö University, built by a team of five. Find restaurants on a map, fill the cart and check out. I was the scrum master.",
    description: [
      "A food delivery site for students at Malmö University. Students find local restaurants on a map, see at a glance if they are open, pick meals, drinks and sides, and order for delivery by bicycle or pickup. The checkout has a student discount, and the Swish payment is a demo with no real payment.",
      "A school project built by a team of five. I was the scrum master: I set up the tasks on a Kanban Board using Miro, kept us on track to finish before the deadline, and made sure everyone had something to do and knew how to do it.",
    ],
    highlights: [
      "Team of five, with me as scrum master",
      "Map of the restaurants around the university",
      "Restaurant search with dietary filters and an open/closed label",
      "Cart and checkout with student discount, delivery or pickup",
      "Accessibility rules checked by the linter",
      "Tests with Vitest, and CI/CD with GitHub Actions",
    ],
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Material UI",
      "React Router",
      "MapLibre",
      "Vitest",
    ],
    filters: ["React", "TypeScript"],
    image: campusEatsImg,
    imageAlt:
      "Campus Eats website on a monitor, laptop, tablet and phone, showing the restaurant map and list",
    liveUrl: "https://niclo1337.github.io/campus-eats/",
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    year: 2026,
    type: "Lexicon – Project 3",
    featured: false,
    summary:
      "This portfolio: a multi-page React app with a project filter, a contact form that really sends messages, light and dark themes and neon cursor effects.",
    description: [
      "My personal developer portfolio, the site you are looking at. It is a multi-page React app with a deep dark blue theme, light-blue neon effects and a split layout with bento grids.",
      "Built as Project 3 of the frontend part of the C# course at Lexicon, to practise React, React Router, reusable components, state and automated testing.",
    ],
    highlights: [
      "Project list filtered by technology, with the filter stored in the URL",
      "A detail page for every project",
      "Contact form that validates every field and sends through Web3Forms",
      "Light and dark themes, and effects that can be switched off",
      "Cursor trail and spotlight tuned with 4× CPU throttling",
      "Automated unit and integration tests with Vitest",
    ],
    tech: ["React", "JavaScript", "React Router", "Vite", "Vitest"],
    filters: ["React", "JavaScript"],
    image: developerPortfolioImg,
    imageAlt:
      "Developer Portfolio website on a monitor, laptop, tablet and phone, showing the Projects page",
    liveUrl: "https://frontend-projects-phi-topaz.vercel.app/",
    repoUrl:
      "https://github.com/NiclO1337/frontend-projects/tree/main/project3-portfolio-website",
  },
  {
    slug: "bun-intended",
    title: "Bun Intended",
    year: 2026,
    type: "Lexicon – Project 2",
    featured: false,
    summary:
      'Multi-page website for a fictional Stockholm burger restaurant with a dark "ketchup & mustard" theme, menu filter, live open-now badge and a validated booking form.',
    description: [
      "A website for a fictional burger restaurant on Södermalm in Stockholm. It has to make people hungry, answer the practical questions (menu, prices, opening hours, where it is) and make it easy to book a table.",
      "Built as Project 2 of the frontend part of the C# course at Lexicon, to practise multi-page layouts, Bootstrap, responsive design, UI/UX and JavaScript interaction.",
    ],
    highlights: [
      "Menu page with a category filter",
      "Image slider on the home page",
      'A live "open now" badge on the Hours & Location page',
      "Validated table booking form",
      "Allergens page, so every guest knows what is in the food",
    ],
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    filters: ["HTML", "CSS", "JavaScript"],
    image: bunIntendedImg,
    imageAlt:
      "Bun Intended website on a monitor, laptop, tablet and phone, showing the Our Story page",
    liveUrl: "https://frontend-projects-project2-modern-b.vercel.app/",
    repoUrl:
      "https://github.com/NiclO1337/frontend-projects/tree/main/project2-modern-business-website",
  },
  {
    slug: "modern-cv",
    title: "Modern CV",
    year: 2026,
    type: "Lexicon – Project 1",
    featured: false,
    summary:
      "One-page responsive CV in the style of a modern Canva template, with dark mode and a PDF download.",
    description: [
      "A one-page CV website in a clean, modern and professional style. The design is inspired by modern Canva CV templates, with a dark navy sidebar and a light main column.",
      "Built as Project 1 of the frontend part of the C# course at Lexicon, to practise semantic HTML, CSS layout (Flexbox and Grid), UI design and responsive design.",
    ],
    highlights: [
      "Single column on mobile, two columns on desktop",
      "Experience and education timeline",
      "Dark mode",
      "CV available as a PDF download",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    filters: ["HTML", "CSS", "JavaScript"],
    image: modernCvImg,
    imageAlt:
      "Modern CV website in light and dark mode on a monitor, laptop, tablet and phone",
    liveUrl: "https://frontend-projects-project1-modern-c.vercel.app/",
    repoUrl:
      "https://github.com/NiclO1337/frontend-projects/tree/main/project1-modern-cv-webpage",
  },
  {
    slug: "dragons-ledger",
    title: "Dragon's Ledger",
    year: 2026,
    type: "Lexicon – C# milestone project",
    featured: false,
    summary:
      "C# console app for tracking income and expenses by month, with sorting, filtering, editing and autosave to a JSON file.",
    description: [
      "A console application written in C# on .NET 10, where a dragon guards your gold. You record incomes and expenses, give each one a month, and review them through a text menu. Entries can be listed, sorted, filtered, edited and removed, and the data is saved to a JSON file and restored the next time the app starts.",
      "Built as the milestone project of the C# course at Lexicon. It is split into separate projects for the domain, the saving and the user interface, so the compiler stops the domain code from reaching into the saving or the UI. It is a console app, so there is no live demo, but the source code is public.",
    ],
    highlights: [
      "Income and expense as subclasses, so no calculation needs an if on the type",
      "Sort, filter and search by title in paginated lists",
      "Balance summary for all time or per month",
      "Autosave, with crash-safe writes through a temporary file",
      "Repository behind an interface, so the domain can be tested without files",
      "Money stored as decimal, never double, so the arithmetic is exact",
    ],
    tech: ["C#", ".NET", "JSON", "xUnit"],
    filters: ["C#"],
    image: dragonsLedgerImg,
    imageAlt:
      "Dragon's Ledger in three terminal windows, showing the welcome screen, a monthly summary and editing",
    repoUrl: "https://github.com/NiclO1337/Csharp-milestone-project",
  },
  {
    slug: "weightlifting-calculator",
    title: "Weightlifting Calculator",
    year: 2025,
    type: "Personal project",
    featured: true,
    summary:
      'Calculates training weights from a 1RM, shows which plates to load, and has a "Free Calc" bar builder. Settings are saved locally and it can be installed as a PWA.',
    description: [
      'Calculates training weights as percentages of a one-rep max (1RM) and shows which plates to load on the bar. A "Free Calc" mode lets you build a bar plate by plate.',
      "Settings are saved locally in the browser, and the app can be installed on a phone as a progressive web app (PWA).",
    ],
    highlights: [
      "1RM calculator with a table of percentages",
      "Shows which plates to load for each weight",
      "Free Calc bar builder",
      "Settings saved locally",
      "Installable as a PWA",
      "Tests written with Vitest",
    ],
    tech: ["React", "JavaScript", "Vite", "Vitest", "PWA"],
    filters: ["React", "JavaScript"],
    image: weightliftingCalculatorImg,
    imageAlt:
      "Weightlifting Calculator app on a monitor, laptop, tablet and phone, showing the 1RM table",
    liveUrl: "https://niclo1337.github.io/weightlifting-calculator",
    repoUrl: "https://github.com/NiclO1337/weightlifting-calculator",
  },
  {
    slug: "purrfect-paws-predictor",
    title: "Purrfect Paws Predictor",
    year: 2024,
    type: "Code Institute – PP5",
    featured: false,
    summary:
      "A convolutional neural network trained on 25,000 images to tell cats from dogs, with a Streamlit dashboard for the data study and live predictions.",
    description: [
      "A convolutional neural network trained on 25,000 images to tell cats from dogs. A Streamlit dashboard presents the project summary, the image study, the hypotheses and the model's performance metrics, and lets you try live predictions.",
      "To be honest about the result: the deployed model struggles with live images, as the project's README notes. Built as Portfolio Project 5 of the Code Institute Diploma in Fullstack Software Development, specialising in Data Engineering, Predictive Analytics and AI.",
    ],
    highlights: [
      "Neural network trained on 25,000 images",
      "Streamlit dashboard with an image study, hypotheses and performance metrics",
      "Live predictions in the dashboard",
      "Open about its limits: the deployed model struggles with live images",
    ],
    tech: ["Python", "TensorFlow", "Streamlit", "Pandas", "Jupyter"],
    filters: ["Python"],
    image: purrfectPawsImg,
    imageAlt:
      "Purrfect Paws Predictor dashboard on a monitor, laptop, tablet and phone, showing the metrics",
    liveUrl: "https://purrfect-paws-predictor-ab2bd8b45a44.herokuapp.com/",
    repoUrl: "https://github.com/NiclO1337/pp5-cats-vs-dogs",
  },
  {
    slug: "banana-palace",
    title: "Banana Palace",
    year: 2024,
    type: "Code Institute – PP4",
    featured: false,
    summary:
      "Full-stack Django restaurant site with user accounts, table reservations (create/edit/cancel), menu and discounts. Planned with agile user stories on GitHub Projects.",
    description: [
      "A full-stack Django website for a restaurant. Visitors can create an account, look at the menu and discounts, and reserve a table by picking it on a floor plan. Reservations can be edited and cancelled later.",
      "Planned with agile user stories on GitHub Projects. Built as Portfolio Project 4 of the Code Institute Diploma in Fullstack Software Development.",
    ],
    highlights: [
      "User accounts with Allauth",
      "Table reservations: create, edit and cancel",
      "Pick a table on a floor plan",
      "Menu and discounts",
      "Planned with agile user stories on GitHub Projects",
    ],
    tech: ["Python", "Django", "JavaScript", "Bootstrap", "PostgreSQL"],
    filters: ["Python", "Django", "JavaScript"],
    image: bananaPalaceImg,
    imageAlt:
      "Banana Palace website on a monitor, laptop, tablet and phone, showing the reservation floor plan",
    liveUrl: "https://banana-palace-9ad263ab8cf3.herokuapp.com/",
    repoUrl: "https://github.com/NiclO1337/pp4-banana-palace",
  },
  {
    slug: "dream-achiever",
    title: "Dream Achiever",
    year: 2023,
    type: "Code Institute – PP3",
    featured: false,
    summary:
      "Python command-line budget calculator that works out how long it takes to reach a savings goal and gives money-saving tips.",
    description: [
      "A Python command-line program that works out how long it takes to reach a savings goal and gives tips for saving money. It runs in a terminal embedded in the web page.",
      "Built as Portfolio Project 3 of the Code Institute Diploma in Fullstack Software Development.",
    ],
    highlights: [
      "Calculates how long it takes to reach a savings goal",
      "Gives money-saving tips",
      "Runs in a terminal in the browser",
    ],
    tech: ["Python"],
    filters: ["Python"],
    image: dreamAchieverImg,
    imageAlt:
      "Dream Achiever program in a terminal on a monitor, laptop, tablet and phone, over a sky background",
    liveUrl: "https://dream-achiever-3a6af54c4f68.herokuapp.com/",
    repoUrl: "https://github.com/NiclO1337/pp3-dream-achiever",
  },
  {
    slug: "rps-battle-arena",
    title: "RPS Battle Arena",
    year: 2023,
    type: "Code Institute – PP2",
    featured: false,
    summary:
      "Rock-paper-scissors game in JavaScript against the character Arnold, with score tracking and smooth screen transitions.",
    description: [
      "A rock-paper-scissors game written in JavaScript. You play against a character called Arnold, the score is tracked round by round, and the screens change with smooth transitions.",
      "Built as Portfolio Project 2 of the Code Institute Diploma in Fullstack Software Development.",
    ],
    highlights: [
      "Play against Arnold",
      "Score tracking",
      "Smooth screen transitions",
      "Choose a colour theme",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    filters: ["HTML", "CSS", "JavaScript"],
    image: rpsBattleArenaImg,
    imageAlt:
      "RPS Battle Arena game on a monitor, laptop, tablet and phone, shown in different colour themes",
    liveUrl: "https://niclo1337.github.io/pp2-playtime/",
    repoUrl: "https://github.com/NiclO1337/pp2-playtime",
  },
  {
    slug: "strawberry-lovers",
    title: "Strawberry Lovers",
    year: 2023,
    type: "Code Institute – PP1",
    featured: false,
    summary:
      "Static multi-page community site about growing strawberries, with recipes, a gallery and a sign-up form.",
    description: [
      "A static multi-page website for a community of strawberry lovers, with tips for growing strawberries, recipes, a photo gallery and a sign-up form.",
      "Built as Portfolio Project 1 of the Code Institute Diploma in Fullstack Software Development.",
    ],
    highlights: [
      "Tips for growing strawberries",
      "Recipes",
      "Photo gallery",
      "Sign-up form",
    ],
    tech: ["HTML", "CSS"],
    filters: ["HTML", "CSS"],
    image: strawberryLoversImg,
    imageAlt:
      "Strawberry Lovers website on a monitor, laptop, tablet and phone, showing the sign-up form",
    liveUrl: "https://niclo1337.github.io/pp1-strawberry-lovers/index.html",
    repoUrl: "https://github.com/NiclO1337/pp1-strawberry-lovers",
  },
];
