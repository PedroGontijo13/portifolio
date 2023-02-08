// Enter all your detials in this file
// Logo images
import enterprise from "./assets/Enterprise.png";
// Profile Image
import profile from "./assets/profile.jpg";
// Tech stack images
import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.png";
import react from "./assets/techstack/react.png";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.png";
import bootstrap from "./assets/techstack/bootstrap.png";
import node from "./assets/techstack/node.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import npm from "./assets/techstack/npm.png";
import postman from "./assets/techstack/postman.png";
import figma from "./assets/techstack/figma.png";
// Porject Images
import projectImage1 from "./assets/projects/project1.jpg";
import projectImage2 from "./assets/projects/project2.jpg";
import projectImage3 from "./assets/projects/project3.jpg";

// Logos
export const logos = {
  logogradient: enterprise,
  logo: enterprise,
};

// Enter your Personal Details here
export const personalDetails = {
  name: "Pedro Gontijo",
  tagline: "I'm a passionate full-stack developer",
  img: profile,
  about: `Hello 👋, I'm Pedro Gontijo A passionate full-stack developer from Brazil living in Canada studying Web Development. Started self-taught studies in 2019 with a main focus on the web, starting with html and javascript. Currently I develop interfaces mainly with ReactJS and NodeJS. Mainly focused on the front end.`,
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/pedro-tolentino-b08989204/",
  github: "https://github.com/PedroGontijo13",
  twitter: "https://twitter.com/pedrotolentino2",
  instagram: "https://www.instagram.com/pedrtolentino",
};

// Enter your Work Experience here
export const workDetails = [
  {
    Position: "Hardware Maintenance",
    Company: `Freelance`,
    Location: "Belo Horizonte - MG, Brasil",
    Type: "Full Time",
    Duration: "Sep 2021 - Dec 2021",
  },
];


// Enter your Education Details here
export const eduDetails = [
  {
    Position: "Frontend Development",
    Company: "Udemy, YouTube, Google, RocketSeat, Alura",
    Location: "Online",
    Type: "Full Time",
    Duration: "Jan 2020 - Present",
  },
  {
    Position: "Bachelor in Computer Science",
    Company: `Puc Minas`,
    Location: "Belo Horizonte - MG, Brasil",
    Type: "Full Time",
    Duration: "July 2020 - Present",
  },
  {
    Position: "Web Developer - Co-op Term",
    Company: `Cornerstone International Community`,
    Location: "Vancouver - BC, Canada",
    Type: "Full Time",
    Duration: "May 2022 - Present",
  },
];

// Tech Stack and Tools
export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  react: react,
  redux: redux,
  sass: sass,
  tailwind: tailwind,
  bootstrap: bootstrap,
  vscode: vscode,
  postman: postman,
  node: node,
  npm: npm,
  git: git,
  github: github,
  figma: figma,
};

// Enter your Project Details here
export const projectDetails = [
  {
    title: "Database - Crud",
    image: projectImage1,
    description: `API that connects to a PostgreSQL database and creates a CRUD for using the database.`,
    techstack: "NodeJs, ReactJs and Typescript",
    previewLink:
      "https://www.linkedin.com/feed/update/urn:li:activity:6910090386300370944/?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A6910090386300370944%29",
    githubLink: "https://github.com/PedroGontijo13/ReactFrontCrudDB",
  },
  {
    title: "React Calculator",
    image: projectImage2,
    description: `Simple project that create a Calculator maked with ReactJs with TypeScript.`,
    techstack: "ReactJs, Css3",
    previewLink: "https://github.com/PedroGontijo13/ReactCalculator",
    githubLink: "https://github.com/PedroGontijo13/ReactCalculator",
  },
  {
    title: "React Movies",
    image: projectImage3,
    description: `Movies page that contains movie information, such as ratings. Using React Js and Axios to fetch the Movie Db Api data.`,
    techstack: "ReactJs, Css3, Axios",
    previewLink: "https://lentaenterprise.github.io/",
    githubLink: "https://github.com/PedroGontijo13/lentaenterprise.github.io",
  },
];

// Enter your Contact Details here
export const contactDetails = {
  email: "pedrotolentino2002@gmail.com",
  phone: "+1 (236)-514-7081",
};
