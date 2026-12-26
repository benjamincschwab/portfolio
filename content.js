// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// Text goes between `backticks` (apostrophes are fine inside them).
// Keep the commas and brackets where they are.
// Each "id" must be unique within its list: lowercase, no spaces.
// To show a photo, upload it to your repo and add:  image: `photo.jpg`

const SITE = {
  name: `Benjamin Schwab`,
  tagline: `Mechanical Engineering senior at the University of Illinois Urbana-Champaign`,
  about: `about.`,

  contact: {
    email: `benjamincschwab@gmail.com`,
    linkedin: `https://www.linkedin.com/in/ben-schwab-3b4141290/`,
    github: `https://github.com/benjamincschwab`,
  },

  // Home page projects. Use the address shown after # on that project's page.
  featured: [
    `extracurriculars/irobotics/ied/pikipek`,
    `extracurriculars/irobotics/ied/killswitch`,
    `personal/side-project`,
  ],

  extracurriculars: [
    {
      id: `irobotics`,
      title: `iRobotics`,
      summary: `President. Member since 2023.`,
      links: [[`iRobotics website`, `https://irobotics.illinois.edu`]],
      timeline: [
        [`Member`, 2023, 2027],
        [`External Publicity Director`, 2024, 2025],
        [`Vice President`, 2025, 2026],
        [`President`, 2026, 2027],
      ],
      children: [
        {
          id: `ied`,
          title: `Interestingly Engineered Device (IED)`,
          summary: `Class of 2027 combat robotics team building 30 lb class bots.`,
          children: [
            { id: `bunny-holly`, title: `Bunny Holly`, summary: `4-wheel-drive vertical spinner.`,
            details: `Designed 2023 to 2024. Competed 2024 to 2025.` },
            { id: `killswitch`, title: `Killswitch`, summary: `45 lb shuffling eggbeater.`,
            details: `Designed 2024 to 2025. Competing since 2025.` },
            { id: `pikipek`, title: `Pikipek`, summary: `4-wheel-drive vertical spinner with a retractable front wedge.`,
            details: `The retracting wedge lets it fight much like a hammer-saw. Design began in 2025, with competition planned for 2027.` },
          ],
        },
        { id: `tanke`, title: `ESPL T.A.N.K.E.`, summary: `Project team member, 2023 to 2024.`,
            details: `` },
        { id: `robosub`, title: `RoboSub`, summary: `Acting captain, 2026 to present.`,
            details: `` },
      ],
    },
    {
      id: `space-society`,
      title: `Illinois Space Society`,
      summary: `Solid Propellant rocket motor team, since 2025.`,
      links: [[`Space Society website`, `https://www.illinoisspacesociety.org`]],
      timeline: [
        [`Structures subteam`, 2025, 2026],
        [`Consultant`, 2026, 2027],
      ],
      children: [
        { id: `prometheus`, title: `Prometheus`, summary: `Worked on it from 2025 to 2026.`,
            details: `` },
        { id: `x-winder`, title: `X-winder`, summary: `Manufacturing support, 2025 to present.`,
            details: `` },
      ],
    },
    {
      id: `robobrawl`,
      title: `Robobrawl`,
      summary: `Safety Director and announcer. Member since 2023.`,
      links: [
        [`Watch the livestreams`, `https://www.youtube.com/@robobrawl`],
        [`Robobrawl website`, `https://robobrawl.illinois.edu`],
      ],
      timeline: [
        [`Member`, 2023, 2027],
        [`Safety Director`, 2024, 2027],
        [`Announcer`, 2024, 2027],
      ],
      children: [
        { id: `dpd`, title: `Design. Print. Destroy!`, summary: `1 lb combat robot competitions, four each school year.`,
            details: `` },
        { id: `annual`, title: `Robobrawl annual competition`, summary: `3, 12 and 30 lb combat robots, once a year.`,
            details: `` },
      ],
    },
  ],

  academics: [
    {
      id: `me-370`,
      title: `Course number and name`,
      summary: `When you took it.`,
      children: [
        {
          id: `class-project`,
          title: `Class project name`,
          summary: `One sentence on what it was.`,
          details: `The problem, your part, and the result.`,
        },
      ],
    },
  ],

  personal: [
    {
      id: `side-project`,
      title: `Personal project name`,
      summary: `One sentence on what it was.`,
      details: `Why you made it, how you made it, and what you learned.`,
    },
  ],
};
