import enterprise from "./assets/Enterprise.png";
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
import projectImage1 from "./assets/projects/project1.jpg";
import project2 from "./assets/projects/project2.png";
import projectImage3 from "./assets/projects/project3.jpg";
import camilaoImg from "./assets/projects/camilao-sc.png";
import headphoneImg from "./assets/projects/headphoneimg.png";
import fruitShopImg from "./assets/projects/fruit-shop.png";

export const logos = {
  logogradient: enterprise,
  logo: enterprise,
};

export const personalDetails = {
  name: "Pedro Gontijo",
  tagline: "I'm a passionate full-stack developer",
  img: "https://avatars.githubusercontent.com/u/70620630?v=4",
  about: `Front-end developer with an extensive background in programming education and a passion for user experience and interaction design and strength in creative and strategic thinking. Learning and growing as a developer is important to me and I am currently working on 3+ front-end projects for my portfolio. I am excellent at working in teams and enjoy collaboration with peers and at this point in my career, I am looking to hone my skills and improve my technical abilities. I am proficient in developing interfaces using ReactJS and NodeJS. Seeking opportunities to contribute to a web development team and deliver high-quality technical results.`,
};

export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/pedro-tolentino-b08989204/",
  github: "https://github.com/PedroGontijo13",
  twitter: "https://twitter.com/pedrotolentino2",
  instagram: "https://www.instagram.com/pedrtolentino",
};

export const workDetails = [
  {
    Position: "Front-end Software Developer",
    Company: `Dti Digital`,
    Location: "Belo Horizonte - MG, Brasil",
    Type: "Part Time",
    Duration: "Apr 2024 - Present",
  },
  {
    Position: "Hardware Maintenance",
    Company: `Freelance`,
    Location: "Belo Horizonte - MG, Brasil",
    Type: "Full Time",
    Duration: "Sep 2021 - Dec 2021",
  }
];

export const eduDetails = [
  {
    Position: "Web Developer - Co-op Term",
    Company: `Cornerstone International College`,
    Location: "Vancouver - BC, Canada",
    Type: "Full Time",
    Duration: "May 2022 - April 2024",
  },
  {
    Position: "Bachelor in Computer Science",
    Company: `Puc Minas University`,
    Location: "Belo Horizonte - MG, Brasil",
    Type: "Full Time",
    Duration: "July 2021 - Present",
  },
  {
    Position: "Frontend Development",
    Company: "Udemy, YouTube, Google, RocketSeat, Alura",
    Location: "Online",
    Type: "Full Time",
    Duration: "Jan 2020 - Present",
  },
];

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

export const projectDetails = [
  {
    title: "Fruit Shop",
    image: fruitShopImg,
    description: `Next13 full stack e-commerce fruit-shop store.`,
    techstack: "ReactJs, NextJs, Stripe, Zustand, TailWindCss",
    previewLink: "https://gontijos-fruits.vercel.app/",
    githubLink: "https://github.com/PedroGontijo13/portifolio",
  },
  {
    title: "JSM Headphones",
    image: headphoneImg,
    description: `Next13 full stack e-commerce headphones store.`,
    techstack: "ReactJs, NextJs, Stripe",
    previewLink:
      "https://ecommerce-sanity-stripe-main-r1gahvsam-pedrogontijo13.vercel.app/",
    githubLink:
      "https://github.com/PedroGontijo13/ecommerce_sanity_stripe-main",
  },
  {
    title: "Camilao Landing Page",
    image: camilaoImg,
    description: `Landing page to sell a gym course.`,
    techstack: "HTML, CSS, JavaScript",
    previewLink: "https://pedrogontijo13.github.io/Camilao/",
    githubLink: "https://github.com/PedroGontijo13/Camilao",
  },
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
    title: "Rick and Morty",
    image: project2,
    description: `Page that takes Rick and Morty cartoon information and store it using Redux.`,
    techstack: "ReactJs, Css3, Redux, StyledComponents",
    previewLink: "https://meek-unicorn-69b3ba.netlify.app/",
    githubLink: "https://github.com/PedroGontijo13/RickAndMorty",
  },
  {
    title: "React Movies",
    image: projectImage3,
    description: `Movies page that contains movie information, such as ratings. Using React Js and Axios to fetch the Movie Db Api data.`,
    techstack: "ReactJs, TypeScript, Css3, Axios",
    previewLink: "https://react-filmes-project.netlify.app/",
    githubLink: "https://github.com/PedroGontijo13/lentaenterprise.github.io",
  },
];

export const contactDetails = {
  email: "pedrotolentino2002@gmail.com",
  phone: "+55 31 99999-9894",
};
