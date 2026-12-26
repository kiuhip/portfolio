import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Kieu Hiep",
  lastName: "",
  name: `Kieu The Hiep`,
  role: "Cyber Security Intern",
  avatar: "/images/avatar.JPG",
  email: "kieuthehiep@gmail.com",
  location: "Asia/Ho_Chi_Minh", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Tiếng Việt"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/kiuhip",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/kiuhip/",
    essential: true,
  },
  {
    name: "Facebook",
    icon: "facebook",
    link: "https://www.facebook.com/kiuhip19205",
    essential: false,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/",
    essential: true,
  },
  {
    name: "TikTok",
    icon: "tiktok",
    link: "https://www.tiktok.com/@kiuhip19205",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Always work hard for the future</>,
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm Kieu Hiep, a Hanoi-based software and cybersecurity enthusiast. I'm passionate about building secure, efficient, and innovative systems.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Kieu Hiep is a Hanoi-based software and cybersecurity enthusiast with a passion for building secure, efficient, and innovative systems. His work spans malware analysis, secure application development, and entrepreneurial ventures, bridging the gap between technical defense and commerce with the ultimate goal of becoming a leading security expert and driving successful business initiatives.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "CyRadar",
        logo: "/images/company-logo.png",
        timeframe: "3/2026 - Present",
        role: "Cyber Security Intern",
        achievements: [
          <>
            Focused on improving system security and performing malware analysis.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Hanoi University of Science and Technology",
        logo: "/images/hust.svg",
        description: <>2023 - Now: Bachelor of Computer Engineering.</>,
      },
      {
        name: "Vinh Phuc High School for the Gifted",
        logo: "/images/cvp.png",
        description: <>2020 - 2023: Physics specialized class.</>,
      },
    ],
  },
  technical: {
    display: false, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Figma",
        description: (
          <>Able to prototype in Figma with Once UI with unnatural speed.</>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Next.js",
        description: (
          <>Building next gen apps with Next.js + Once UI + Supabase.</>
        ),
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    { src: "/images/gallery/4e1b28f038a1bbffe2b045.jpg", alt: "4e1b28f038a1bbffe2b045.jpg", orientation: "1184 / 1776" },
    { src: "/images/gallery/9d5c4b29537ad024896b3.jpg", alt: "9d5c4b29537ad024896b3.jpg", orientation: "1776 / 1184" },
    { src: "/images/gallery/8eeeae06be573d09644644.jpg", alt: "8eeeae06be573d09644644.jpg", orientation: "1776 / 1184" },
    { src: "/images/gallery/edf7821c924d1113485c43.jpg", alt: "edf7821c924d1113485c43.jpg", orientation: "1776 / 1184" },
    { src: "/images/gallery/cb93cbe7d3b450ea09a52.jpg", alt: "cb93cbe7d3b450ea09a52.jpg", orientation: "2560 / 2264" },
    { src: "/images/gallery/fbb15d1f454cc6129f5d1.jpg", alt: "fbb15d1f454cc6129f5d1.jpg", orientation: "1776 / 1184" },
    { src: "/images/gallery/ec36c3ded38f50d1099e42.jpg", alt: "ec36c3ded38f50d1099e42.jpg", orientation: "1776 / 1184" },
    { src: "/images/gallery/3f3757dc478dc4d39d9c41.jpg", alt: "3f3757dc478dc4d39d9c41.jpg", orientation: "1184 / 1776" },
    { src: "/images/gallery/03ebe000f051730f2a4040.jpg", alt: "03ebe000f051730f2a4040.jpg", orientation: "999 / 1776" },
    { src: "/images/gallery/822bd7c0c79144cf1d8039.jpg", alt: "822bd7c0c79144cf1d8039.jpg", orientation: "1184 / 1776" },
    { src: "/images/gallery/5940b1aba1fa22a47beb38.jpg", alt: "5940b1aba1fa22a47beb38.jpg", orientation: "1776 / 1184" },
    { src: "/images/gallery/d9d38f389f691c37457837.jpg", alt: "d9d38f389f691c37457837.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/0746d1adc1fc42a21bed36.jpg", alt: "0746d1adc1fc42a21bed36.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/d9748c989cc91f9746d835.jpg", alt: "d9748c989cc91f9746d835.jpg", orientation: "1440 / 2560" },
    { src: "/images/gallery/2a327ddd6d8ceed2b79d34.jpg", alt: "2a327ddd6d8ceed2b79d34.jpg", orientation: "1440 / 2560" },
    { src: "/images/gallery/dfcc80209071132f4a6033.jpg", alt: "dfcc80209071132f4a6033.jpg", orientation: "1152 / 2048" },
    { src: "/images/gallery/3ef16c1e7c4fff11a65e32.jpg", alt: "3ef16c1e7c4fff11a65e32.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/3ff2cb07db565808014731.jpg", alt: "3ff2cb07db565808014731.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/3a91607e702ff371aa3e30.jpg", alt: "3a91607e702ff371aa3e30.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/a29c5e694e38cd66942929.jpg", alt: "a29c5e694e38cd66942929.jpg", orientation: "1184 / 1776" },
    { src: "/images/gallery/2a63ae97bec63d9864d728.jpg", alt: "2a63ae97bec63d9864d728.jpg", orientation: "1184 / 1776" },
    { src: "/images/gallery/5262ab97bbc6389861d727.jpg", alt: "5262ab97bbc6389861d727.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/a9b82b4c3b1db843e10c26.jpg", alt: "a9b82b4c3b1db843e10c26.jpg", orientation: "1184 / 1776" },
    { src: "/images/gallery/2b5606ab16fa95a4cceb25.jpg", alt: "2b5606ab16fa95a4cceb25.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/db3053c44395c0cb998424.jpg", alt: "db3053c44395c0cb998424.jpg", orientation: "2560 / 1920" },
    { src: "/images/gallery/9393bb6eab3f2861712e23.jpg", alt: "9393bb6eab3f2861712e23.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/890b700a635be005b94a22.jpg", alt: "890b700a635be005b94a22.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/33b3224e321fb141e80e21.jpg", alt: "33b3224e321fb141e80e21.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/704593448015034b5a0420.jpg", alt: "704593448015034b5a0420.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/71ca23cd309cb3c2ea8d19.jpg", alt: "71ca23cd309cb3c2ea8d19.jpg", orientation: "2048 / 1536" },
    { src: "/images/gallery/dbcb31ca229ba1c5f88a18.jpg", alt: "dbcb31ca229ba1c5f88a18.jpg", orientation: "2048 / 1536" },
    { src: "/images/gallery/7999259e36cfb591ecde17.jpg", alt: "7999259e36cfb591ecde17.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/0e05c103d252510c084316.jpg", alt: "0e05c103d252510c084316.jpg", orientation: "2048 / 1365" },
    { src: "/images/gallery/590d1b0a085b8b05d24a15.jpg", alt: "590d1b0a085b8b05d24a15.jpg", orientation: "2048 / 1365" },
    { src: "/images/gallery/2f8d19840ad5898bd0c414.jpg", alt: "2f8d19840ad5898bd0c414.jpg", orientation: "2048 / 1365" },
    { src: "/images/gallery/eb19cd11de405d1e045113.jpg", alt: "eb19cd11de405d1e045113.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/41ad73a460f5e3abbae412.jpg", alt: "41ad73a460f5e3abbae412.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/12e933e120b0a3eefaa111.jpg", alt: "12e933e120b0a3eefaa111.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/98aa04a117f094aecde110.jpg", alt: "98aa04a117f094aecde110.jpg", orientation: "2560 / 1920" },
    { src: "/images/gallery/0376e57bf62a75742c3b9.jpg", alt: "0376e57bf62a75742c3b9.jpg", orientation: "2048 / 1536" },
    { src: "/images/gallery/0ed08cdb9f8a1cd4459b8.jpg", alt: "0ed08cdb9f8a1cd4459b8.jpg", orientation: "2048 / 1536" },
    { src: "/images/gallery/47b5a6b8b5e936b76ff87.jpg", alt: "47b5a6b8b5e936b76ff87.jpg", orientation: "1920 / 2560" },
    { src: "/images/gallery/41c7cfccdc9d5fc3068c6.jpg", alt: "41c7cfccdc9d5fc3068c6.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/6b4481499218114648095.jpg", alt: "6b4481499218114648095.jpg", orientation: "1440 / 2560" },
    { src: "/images/gallery/2697d198c2c9419718d84.jpg", alt: "2697d198c2c9419718d84.jpg", orientation: "2048 / 1536" },
    { src: "/images/gallery/2f54475a540bd7558e1a3.jpg", alt: "2f54475a540bd7558e1a3.jpg", orientation: "2560 / 1920" },
    { src: "/images/gallery/89407c4f6f1eec40b50f2.jpg", alt: "89407c4f6f1eec40b50f2.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/ef8fbb81a8d02b8e72c11.jpg", alt: "ef8fbb81a8d02b8e72c11.jpg", orientation: "1536 / 2048" },
    { src: "/images/gallery/IMG_8929.JPG", alt: "IMG_8929.JPG", orientation: "3840 / 3840" },
    { src: "/images/gallery/IMG_8189.JPG", alt: "IMG_8189.JPG", orientation: "3840 / 2560" },
    { src: "/images/gallery/IMG_7908.JPG", alt: "IMG_7908.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_7850.JPG", alt: "IMG_7850.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_7849.JPG", alt: "IMG_7849.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_7846.JPG", alt: "IMG_7846.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_6280.JPG", alt: "IMG_6280.JPG", orientation: "2861 / 3840" },
    { src: "/images/gallery/IMG_5115.JPG", alt: "IMG_5115.JPG", orientation: "3840 / 2560" },
    { src: "/images/gallery/IMG_4406.JPG", alt: "IMG_4406.JPG", orientation: "3840 / 2562" },
    { src: "/images/gallery/IMG_4305.JPG", alt: "IMG_4305.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_2891.JPG", alt: "IMG_2891.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/DSC05976.JPEG", alt: "DSC05976.JPEG", orientation: "2561 / 3840" },
    { src: "/images/gallery/C5A397EA-B992-4CB8-9267-14172625BFD8.JPG", alt: "C5A397EA-B992-4CB8-9267-14172625BFD8.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/B1311D19-728E-4E7F-A5FE-43AEC041F51E.JPG", alt: "B1311D19-728E-4E7F-A5FE-43AEC041F51E.JPG", orientation: "3073 / 3840" },
    { src: "/images/gallery/92FC8BCF-4860-46D3-A5AA-CDC111153D68.JPG", alt: "92FC8BCF-4860-46D3-A5AA-CDC111153D68.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/8ac10a960a4c8b12d25d.jpg", alt: "8ac10a960a4c8b12d25d.jpg", orientation: "2048 / 1365" },
    { src: "/images/gallery/80ED15EC-50B9-4028-A3E8-3CD681000E98.JPG", alt: "80ED15EC-50B9-4028-A3E8-3CD681000E98.JPG", orientation: "3073 / 3840" },
    { src: "/images/gallery/662314116_1555976399864971_2753024288643190045_n.jpg", alt: "662314116_1555976399864971_2753024288643190045_n.jpg", orientation: "3840 / 2560" },
    { src: "/images/gallery/661034160_1555975953198349_8627737746448021805_n.jpg", alt: "661034160_1555975953198349_8627737746448021805_n.jpg", orientation: "3840 / 2560" },
    { src: "/images/gallery/3E4E9F18-8F03-4D15-AD5F-1ED680B904B0.JPG", alt: "3E4E9F18-8F03-4D15-AD5F-1ED680B904B0.JPG", orientation: "3072 / 3840" },
    { src: "/images/gallery/32ca059d05478419dd56.jpg", alt: "32ca059d05478419dd56.jpg", orientation: "2048 / 1536" },
    { src: "/images/gallery/3254CB37-7D21-4B27-801C-94CFF7E16911.JPG", alt: "3254CB37-7D21-4B27-801C-94CFF7E16911.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/1a76ab22abf82aa673e9.jpg", alt: "1a76ab22abf82aa673e9.jpg", orientation: "2048 / 1365" },
    { src: "/images/gallery/1E184593-871A-42FA-B934-A9A922D6120B.JPG", alt: "1E184593-871A-42FA-B934-A9A922D6120B.JPG", orientation: "3072 / 3840" },
    { src: "/images/gallery/16BCC79B-C2D5-4852-8175-CB7AB30DE6DC.JPG", alt: "16BCC79B-C2D5-4852-8175-CB7AB30DE6DC.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/IMG_3870.JPG", alt: "IMG_3870.JPG", orientation: "3024 / 4032" },
    { src: "/images/gallery/IMG_3812.JPG", alt: "IMG_3812.JPG", orientation: "3024 / 4032" },
    { src: "/images/gallery/IMG_0876.JPG", alt: "IMG_0876.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_2504.JPG", alt: "IMG_2504.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_2231.JPG", alt: "IMG_2231.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/DSCF1994.JPG", alt: "DSCF1994.JPG", orientation: "2560 / 3840" },
    { src: "/images/gallery/IMG_5534.JPG", alt: "IMG_5534.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/JOY_0551.JPG", alt: "JOY_0551.JPG", orientation: "2555 / 3840" },
    { src: "/images/gallery/JOY_0528.JPG", alt: "JOY_0528.JPG", orientation: "2555 / 3840" },
    { src: "/images/gallery/JOY_0514.JPG", alt: "JOY_0514.JPG", orientation: "2555 / 3840" },
    { src: "/images/gallery/JOY_0475.JPG", alt: "JOY_0475.JPG", orientation: "2555 / 3840" },
    { src: "/images/gallery/IMG_0486.JPG", alt: "IMG_0486.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_2100.JPG", alt: "IMG_2100.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_2096.JPG", alt: "IMG_2096.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_2093.JPG", alt: "IMG_2093.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_2089.JPG", alt: "IMG_2089.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/8E6C71F9-8920-43D4-867F-741FA3068FF1.JPG", alt: "8E6C71F9-8920-43D4-867F-741FA3068FF1.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/IMG_9106.JPG", alt: "IMG_9106.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_9927.JPG", alt: "IMG_9927.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_9406.JPG", alt: "IMG_9406.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_9374.JPG", alt: "IMG_9374.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_8177.JPG", alt: "IMG_8177.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_8152.JPG", alt: "IMG_8152.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_7820.JPG", alt: "IMG_7820.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_0766.JPG", alt: "IMG_0766.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_0730.JPG", alt: "IMG_0730.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_0728.JPG", alt: "IMG_0728.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_0724.JPG", alt: "IMG_0724.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_6544.JPG", alt: "IMG_6544.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/3S0A7861.JPEG", alt: "3S0A7861.JPEG", orientation: "3840 / 2560" },
    { src: "/images/gallery/ZIM00262.JPEG", alt: "ZIM00262.JPEG", orientation: "2560 / 3840" },
    { src: "/images/gallery/IMG_4290.JPG", alt: "IMG_4290.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_4285.JPG", alt: "IMG_4285.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_4861.JPG", alt: "IMG_4861.JPG", orientation: "2560 / 3840" },
    { src: "/images/gallery/IMG_4646.JPG", alt: "IMG_4646.JPG", orientation: "2560 / 3840" },
    { src: "/images/gallery/IMG_4603.JPG", alt: "IMG_4603.JPG", orientation: "2560 / 3840" },
    { src: "/images/gallery/IMG_6636.JPG", alt: "IMG_6636.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_3796.JPG", alt: "IMG_3796.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_3751.JPG", alt: "IMG_3751.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5294.JPG", alt: "IMG_5294.JPG", orientation: "2877 / 3840" },
    { src: "/images/gallery/E482EC6A-0EE9-41EA-9F52-359B15ADAA72.JPG", alt: "E482EC6A-0EE9-41EA-9F52-359B15ADAA72.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5147.JPG", alt: "IMG_5147.JPG", orientation: "3079 / 3840" },
    { src: "/images/gallery/IMG_5146.JPG", alt: "IMG_5146.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5008.JPG", alt: "IMG_5008.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5005.JPG", alt: "IMG_5005.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_0745.JPG", alt: "IMG_0745.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_2226.JPG", alt: "IMG_2226.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_1709.JPG", alt: "IMG_1709.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/A174D11D-917E-4A13-B462-A942B736A3E9.JPG", alt: "A174D11D-917E-4A13-B462-A942B736A3E9.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/IMG_0623.JPG", alt: "IMG_0623.JPG", orientation: "2160 / 3840" },
    { src: "/images/gallery/IMG_4820.JPG", alt: "IMG_4820.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5150.JPG", alt: "IMG_5150.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_4483.JPG", alt: "IMG_4483.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_4427.JPG", alt: "IMG_4427.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_3639.JPG", alt: "IMG_3639.JPG", orientation: "3840 / 2880" },
    { src: "/images/gallery/IMG_2103.JPG", alt: "IMG_2103.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5386.JPG", alt: "IMG_5386.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/IMG_5384.JPG", alt: "IMG_5384.JPG", orientation: "2880 / 3840" },
    { src: "/images/gallery/617B76B6-0E17-4B6C-9576-9CAAC9EEBE29.JPG", alt: "617B76B6-0E17-4B6C-9576-9CAAC9EEBE29.JPG", orientation: "2160 / 3840" },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
