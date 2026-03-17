const education = [
  {
    date: "October 2023",
    degree: "Software Engineering",
    schoolName: "ALX Africa,",
    schoolAddress: "Remote",
  },
  {
    date: "October 2016",
    degree: "Bachelor of Science: Accounting",
    schoolName: "Nnamdi Azikiwe University,",
    schoolAddress: "Awka, Anambra",
  },
  {
    date: "October 2012",
    degree: "Diploma: Accounting",
    schoolName: "Nnamdi Azikiwe University,",
    schoolAddress: "Awka, Anambra",
  },
  {
    date: "October 2016",
    degree: "O'level",
    schoolName: "Excel College,",
    schoolAddress: "Ejigbo, Lagos",
  },
  {
    date: "October 2001",
    degree: "First School Leaving Certificate (FSLC)",
    schoolName: "Oluwole Nursery and Primary School,",
    schoolAddress: "Ejigbo, Lagos",
  },
];

const workHistory: {
  date: string;
  role: string;
  address?: string;
  duties: string[];
}[] = [
  {
    date: "December 2023 - November 2024",
    role: "Web Developer, Edat",
    duties: [
      "Worked primarily as a frontend developer at Edat.",
      "Revamped the website - made the website accessible, responsive, more visually asthetic and added more functionalities to it.",
      "Worked on the backend occasionally - Fixed bugs and created few APIs",
      "I created a cross-platform mobile app for EDAT using React Native.",
    ],
  },
  {
    date: "February 2022 - Current",
    role: "Web Developer, Freelance",
    duties: [
      "Code websites using HTML, CSS and JavaScript.",
      "Planned website development, converting mockups into websites.",
      "Develpoed websites with Wordpress for rapid developemnt.",
      "Developed the back-end of websites using NodeJs and/or Golang and maintaining the website integrty, efficiency and security.",
      "Conducted testing and review of website design for responsiveness, clarity, good user experience and effectiveness.",
    ],
  },
  // {
  //   date: "November 2018 - February 2022",
  //   role: "Accountant, Sun Trading Enterprise",
  //   address: "Surulere, Lagos",
  //   duties: [
  //     "Gathering financial information, prepared documents and closed books",
  //     "Documented cash, credit, fixed assets, accrued expenses and line of credit transactions",
  //     "Compesated daily cash functions like tracking, payroll and wage allocations, budgeting, donating, and cash and banking reconsiliations",
  //     "Reconciled accounts and reviewed expense data, net worths and assets",
  //   ],
  // },
  // {
  //   date: "June 2008 - April 2010",
  //   role: "Cashier, Sun Trading Enterprise",
  //   address: "Surulere, Lagos",
  //   duties: [
  //     "Operated cash register for cash, check and credit card transactions with excellents accuracy levels",
  //     "Worked flexible schedules and extra shifts to meet business needs",
  //     "Helped customers complete purchases, locate items and join reward programs",
  //     "Restocked and orgenised merchandise in front lanes",
  //   ],
  // },
];

const skills = [
  {
    class: "Design Softwares",
    list: [
      ["Figma", 5],
      ["Photoshop", 4],
      ["Adobe XD", 4],
    ],
  },
  {
    class: "Front-End",
    list: [
      ["ReactJS", 5],
      ["NextJS", 5],
      ["Tailwind", 5],
      ["Astro", 5],
    ],
  },
  {
    class: "Back-end",
    list: [
      ["ExpressJS", 5],
      ["Strapi", 4],
      ["HonoJs", 4],
      ["Go-chi", 4],
    ],
  },
  {
    class: "Languages",
    list: [
      ["JavaScript/TypeScript", 5],
      ["GoLang", 4],
      ["SQL", 4],
      ["Bash script", 4],
      ["Python", 3],
      ["CLang", 3],
    ],
  },
] as const;

export { education, workHistory, skills };
