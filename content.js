// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// Text goes between `backticks` (apostrophes are fine inside them).
// Keep the commas and brackets where they are.
// Each "id" must be unique within its list: lowercase, no spaces.
// To show a photo, upload it to your repo and add:  image: `photo.jpg`

const SITE = {
  name: `Your Name`,
  tagline: `Mechanical engineering senior at the University of Illinois Urbana-Champaign`,
  about: `Write a few sentences here: what you like building, what you're looking for after graduation, and one thing about you outside of class.`,

  contact: {
    email: `you@illinois.edu`,
    linkedin: `https://www.linkedin.com/in/your-handle`,
    github: `https://github.com/your-username`,
  },

  // Home page projects. Use the address shown after # on that project's page.
  featured: [
    `extracurriculars/club-one/project-a`,
    `personal/side-project`,
  ],

  extracurriculars: [
    {
      id: `club-one`,
      title: `Club name`,
      summary: `Your role and years involved.`,
      children: [
        {
          id: `project-a`,
          title: `Club project name`,
          summary: `One sentence on what it was.`,
          details: `The problem, what you did, the tools you used, and the result. Numbers help.`,
        },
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
