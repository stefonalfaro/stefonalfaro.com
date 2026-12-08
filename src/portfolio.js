/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: false, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Stefon Alfaro",
  title: "Head of Engineering & Software Architect",
  title2: ".NET, Angular, EDI, AI Agents, Integrations, Compliance Systems",
  subTitle: emoji(
    "Over the last 10+ years I have built and run the software behind two operations-heavy industries: third-party logistics, and more recently property management. At my current company I started as the only developer, created the Engineering department, and now lead it while owning the compliance, integration, and build-versus-buy decisions the business depends on. I still write production code, but my job is to be accountable for the whole system: architecture, cost, and regulatory exposure."
  ),
  // One column per industry on the homepage. `link` is optional and should
  // only point at pages that already have real content.
  verticals: [
    {
      title: "Logistics & Supply Chain",
      tagline:
        "Third-party logistics: warehousing, transportation, and cross-border freight",
      highlight:
        "IT and software for 3PL warehouses totalling 540,000\u00a0sq\u00a0ft",
      points: [
        {
          title: "Warehouse Management System",
          text: "Designed and built a custom WMS for a 3PL: mobile scanner workflows, virtual warehouses per client, SSRS reporting, and a client-facing API for automatic order creation.",
          link: "/ERP/Warehouse-Management-Systems"
        },
        {
          title: "X12 EDI",
          text: "BizTalk Server as the EDI engine, acting as the VAN for clients: inbound 940s and 850s, outbound 945s and 856 Advance Ship Notices for trading partners such as Walmart and SPS Commerce."
        },
        {
          title: "Carrier integrations",
          text: "FedEx, UPS, Canada Post, GLS Canada, and Canpar: multi-carrier rate shopping, label generation, tracking, and shipping on client-owned accounts."
        },
        {
          title: "eCommerce fulfillment",
          text: "Shopify and WooCommerce integrations that create warehouse orders automatically, push tracking numbers back to the store, and keep inventory in sync."
        },
        {
          title: "Customs automation",
          text: "Automated cross-border customs processes (PARS/PAPS) for freight moving between Canada and the US."
        },
        {
          title: "Warehouse IT operations",
          text: "Ran IT for four warehouses coast to coast: Active Directory, Windows Server, firewalls, site-to-site VPNs, and the mobile scanner WiFi roaming fix no other contractor could solve."
        }
      ]
    },
    {
      title: "Property Management",
      tagline: "Engineering lead for a California property management\u00a0company",
      highlight:
        "About $7,100 USD per month of recurring vendor costs replaced with in-house systems",
      points: [
        {
          title: "Trust accounting and DRE compliance",
          text: "Technical owner of the trust accounting and California Department of Real Estate (DRE) compliance requirements, and the tenant and vendor processes behind the rental portfolios."
        },
        {
          title: "Metro 2 credit reporting",
          text: "Implemented Metro 2 credit reporting in-house, saving the company $6,000 USD per month."
        },
        {
          title: "Rentvine and AppFolio",
          text: "Custom integrations with both property management platforms: work orders, tenant and vendor records, bills, and documents."
        },
        {
          title: "Inbound AI phone agents",
          text: "AI agents answer inbound calls, verify the caller's number against the tenant records in AppFolio or Rentvine, and place the work order directly in the system."
        },
        {
          title: "Custom VoIP phone system",
          text: "Replaced Quo with an in-house VoIP phone system and iOS and Android apps, saving $600 USD per month."
        },
        {
          title: "Shared team inbox",
          text: "Replaced Hiver with a custom shared Gmail inbox, saving around $500 USD per month."
        }
      ]
    }
  ],
  resumeLink:
    "https://tor55ty39q.ufs.sh/f/VzFFdXTN6h2HNjRk5bsoydxXDHLmYM0ghjs6i3IWUbP4lRJQ", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/stefonalfaro",
  linkedin: "",
  gmail: "stefonalfaro@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  youtube:"https://www.youtube.com/@stefonalfaro4389",
  reddit:"https://www.reddit.com/user/StefonAlfaro3PLDev/",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Skills and Specializations",
  subTitle: "I architect my systems with a separate frontend and backend. My frontend development is done with Angular and my backend development is done with the .NET WebAPI. For enterprise applications I use Entity Framework as the ORM to connect to either SQL Server or Postgres. I have experience deploying and managing both on-premises and cloud so in our CI/DI pipelines we will have Development and Production instances setup to deploy on branch merges.",
  skills: [
    {
      title: "Business Systems",
      description: "EDI X12 Integration, Logistics & Supply Chain, Warehouse Management, Transportation Management, Customs & Cross-Border Trade"
    },
    {
      title: "Backend Development",
      description: "C#, .NET WebAPI, Entity Framework, Azure Functions, AWS Lambda, TypeScript Node, SignalR Real-time Communication"
    },
    {
      title: "Frontend Development",
      description: "Angular with Responsive Web Design for Mobile compataibility."
    },
    {
      title: "System Integration",
      description: "BizTalk Server, API Development, custom Middlewares, Legacy System Migration, FTP, AS/2, Government Compliance Systems (PARS/PAPS)"
    },
    {
      title: "Cloud & DevOps",
      description: "Azure (Functions, ServiceBus, CosmosDB, Docker), AWS (Lambda, Docker), IIS Deployment, Windows Server Administration"
    },
    {
      title: "Database Systems",
      description: "SQL Server, MySQL, CosmosDB, PostgreSQL, and Firebase. Database Performance Optimization, Custom Migration Scripts"
    },
    {
      title: "AI & Machine Learning",
      description: "OpenAI Integration, LangChain, Custom LLM Platforms, Document Processing, Python. I have built custom RAG systems giving LLMs access to knowledge bases using Vector Databases and Embedding models."
    },
    {
      title: "X12 EDI",
      description:"My entire career has been spent working with 3rd party logistics warehousing and transportation. We receive 940s, sent 945s, I direct experience working with partners such as SPS Commerce, sending 856 Advance Ship Notices to Walmart on behalf of our customers, and connecting to custom warehouse management systems."
    },
    {
      title: "Android and iOS Apps",
      description: "I use the Cordova framework which allows my Angular code to be compiled into native Android .APKs and iOS .IPA files. This allows a single code base to deploy, sign, and publish Apps for both Google Play and Apple App Store. I have my own Google and Apple Developer Account and understand the business process you will need to go through."
    },
    {
      title: "Payment Processing",
      description: "I use Stripe for processing credit cards allowing you to process payments online and also setup recurring subscriptions. For eCommerce websites we use WooCommerce which integrates with Stripe and you can manage your products easily. I have done custom integrations with Stripe and understand the process of it well."
    },
    {
      title: "Business Formation and International Tax Strategies",
      description: "I have a US LCC, Canadian federal corporation, and United Kingdom Limited company. I understand the process foreign and domestic clients must go through when starting a new business along with the documentation and compliance required for opening business banks with instituions such as Mercury and Wise. For clients wishing to protect their identity I have experience using registered agents in states such as Wyoming which allow anonymous ownership, meaning you can still get your EIN number, DUNS number, and open Google and Apple developer accounts while your personal information remains protected."
    }
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon https://fontawesome.com/icons?d=gatypellery */

  softwareSkills: [
    {
      skillName: "Angular",
      imgUrl: require("./assets/images/angular.png")
    },
    {
      skillName: "TypeScript",
      imgUrl: require("./assets/images/ts.png")
    },
    {
      skillName: "SQL Server",
      imgUrl: require("./assets/images/sqlserver.png")
    },
    {
      skillName: "Azure",
      imgUrl: require("./assets/images/azure.png")
    },
    {
      skillName: "AWS",
      imgUrl: require("./assets/images/aws2.png")
    },
    {
      skillName: "Windows Server",
      imgUrl: require("./assets/images/windows-server.png")
    },
    {
      skillName: "Networking",
      fontAwesomeClassname: "fa fa-network-wired"
    },
    {
      skillName: "Firebase",
      imgUrl: require("./assets/images/firebase.png")
    },
    {
      skillName: "Docker",
      imgUrl: require("./assets/images/docker2.png")
    },
    {
      skillName: ".NET",
      imgUrl: require("./assets/images/dotnet.png")
    },
    {
      skillName: "EDI X12",
      imgUrl: require("./assets/images/x12.png")
    },
    {
      skillName: "Android Apps",
      imgUrl: require("./assets/images/googleplay-modified.png")
    },
    {
      skillName: "iOS Apps",
      imgUrl: require("./assets/images/iOSApps.png")
    },
    {
      skillName: "Stripe",
      imgUrl: require("./assets/images/stripe.png")
    },
    {
      skillName: "Quickbooks",
      imgUrl: require("./assets/images/qb.png")
    },
    {
      skillName: "Rentvine",
      imgUrl: require("./assets/images/rentvine.png")
    },
    {
      skillName: "AppFolio",
      imgUrl: require("./assets/images/appfolio.png")
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Queen's University",
      logo: require("./assets/images/queenslogo.png"),
      subHeader: "Bachelor Computer Science",
      duration: "2012 - 2013",
      desc: "Kingston, ON",
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Backend (.NET, C#, Web API)",
      progressPercentage: "92%"
    },
    {
      Stack: "Frontend (Angular, TypeScript)",
      progressPercentage: "85%"
    },
    {
      Stack: "Angular Web Application Frontend",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "",
      company: "Rentor",
      companylogo: require("./assets/images/rentor.png"),
      date: "2026 – Present",
      desc: "",
      descBullets: [
        "Started as a solo developer and created the Engineering department.",
        "Leading a fullstack team of two Junior Developers. Handling the job posting, skill tests, and interviews choosing two final candidiates to present to CEO."
      ]
    },
    {
      role: "Backend Team Leader",
      company: "Pioneering Programmers",
      companylogo: require("./assets/images/pp.png"),
      date: "2022 – 2024",
      desc: "",
      descBullets: [
        "Led a backend team of 3 junior developers, overseeing recruitment, interviewing, mentoring, and technical guidance in an Agile/SCRUM environment.",
        "Coordinated sprint deliverables, wrote User Stories, and planned entire Epics to ensure alignment with business requirements.",
        "Managed backend development for a high-profile Kaseya MSP software called audIT.",
        "Designed and implemented a custom AI platform for business document interaction.",
      ]
    },
    {
      role: "Systems Analyst",
      company: "DWS Logistics Inc.",
      companylogo: require("./assets/images/dws.jpg"),
      date: "2018 – 2020",
      desc: "",
      descBullets:[
        "Solved a complex WiFi handover issue where mobile scanners disconnected between access points, an issue no other contractor could resolve, resulting in a full-time job offer recognizing technical expertise and problem-solving skills.",
        "Reported to the Vice President of Eastern Canada, managing IT operations across four warehouses totaling 500,000 sqft.",
        "Led the centralization of IT systems, documenting setup and infrastructure for Active Directory and Windows servers.",
        "Developed custom software integrations to enhance and automate business processes.",
        "Oversaw security infrastructure, managing firewalls, site-to-site VPNs, and implementing robust measures to protect IT assets and data.",
      ]
    },
    {
      role: "Fullstack Developer",
      company: "GAPP Express Inc.",
      companylogo: require("./assets/images/gapp.jpg"),
      date: "2016 – 2018, 2020 - 2022, 2025 - 2026",
      descBullets: [
        "Reported directly to the President, managing IT and software development for a 40,000 sqft warehouse and overseeing all network and computer systems including Active Directory and Windows servers.",
        "Mentored junior developers and ensured adherence to business rules and domain-driven design principles.",
        "Developed a custom Warehouse Management System with mobile scanner integration, streamlining operations and enabling automatic order creation from clients.",
        "Implemented X12 EDI integrations and participated in customer meetings, orchestrating and mapping inbound EDI X12 940s and outbound 945s and 856s for trading partners such as WalMart and SPS Commerce.",
        "Developed a QuickBooks Cloud integration to post invoices from ERP systems.",
      ]
    },
    {
      role: "Web Developer",
      company: "Simcoe Web Solutions",
      companylogo: require("./assets/images/SimcoeWebSolutionsSquareL.png"),
      date: "2014 - 2016",
      descBullets: [
        "Designed and developed custom websites for small businesses using either HTML5/CSS3 or WordPress-based templates.",
        "Configured WooCommerce for eCommerce sites, enabling clients to manage products, pricing, and inventory, and integrate with Stripe for secure payment processing.",
        "Managed hosting infrastructure through WHM/cPanel and DNS via Cloudflare.",
        "Performed client-facing sales and cold outreach to small businesses without websites."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Professional Projects",
  subtitle: "",
  projects: [
    {
      image: require("./assets/images/audit.webp"),
      projectName: "audIT by Kaseya",
      projectDesc: "In preparation for the announcement of Kaseya’s acquisition of audIT, I lead the Backend Team as we implemented many features and integrations in this sales presentation software for MSPs with thousands of active users.",
      footerLink: [
        {
          name: "Learn about audIT by Kaseya",
          url: "https://www.auditforit.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/eava.webp"),
      projectName: "EAVA AI",
      projectDesc: "AI document management and interaction platform using open source foundational LLM and Embedding models.",
      footerLink: [
        {
          name: "Learn about EAVA",
          url: "https://get.eava.ai/"
        }
      ]
    },
    {
      image: require("./assets/images/gappwms.jpg"),
      projectName: "GAPP Warehouse Management System",
      projectDesc: "Developed a comprehensive warehouse management system. Managed inventory, sales and purchase orders, and implemented mobile barcode scanning, XML import/export, 2Ship shipping and rates integration, and BizTalk EDI integration for X12 940 and 856.",
      footerLink: [
        {
          name: "Learn about GAPP WMS",
          url: "https://erp.gappexpress.com/wms/"
        }
      ]
    },
    {
      image: require("./assets/images/TLS.jpg"),
      projectName: "TLS Transportation Management System",
      projectDesc: "Created an end-to-end transportation management system. Handled billing, waybills, manifests, and consolidations for third-party logistics, including shipping labels, invoices, bill of ladings, Fedex shipping and rates integration, and Quickbooks invoice integration.",
      footerLink: [
        {
          name: "Learn about TLS",
          url: "https://erp.gappexpress.com/tms/"
        }
      ]
    },
    {
      image: require("./assets/images/eManifest.png"),
      projectName: "Eshpre Global Customs Broker eManifest System",
      projectDesc: "Developed automated eManifest submission system for customs broker to comply with new Canada Border Services Agency and US Customs requirements. Integrated PARS (Pre-Arrival Review System) and PAPS (Pre-Arrival Processing System) APIs to enable electronic pre-clearance of cross-border shipments, replacing manual border processes.",
      footerLink: [

      ]
    },
    {
      image: require("./assets/images/tlsv3.jpg"),
      projectName: "Stonegate Logistics Legacy ERP Data Migration",
      projectDesc: "Architected and executed complete migration of transportation management system from legacy FoxPro database to modern SQL Server infrastructure. Developed custom data transformation scripts, ensured zero data loss during cutover, and maintained business operations continuity throughout multi-phase migration process.",
      footerLink: [

      ]
    },
    {
      image: require("./assets/images/edi_logo.jpg"),
      projectName: "EDI X12 for GAPP Warehouse",
      projectDesc: "Using BizTalk Server to fully automated order processing and shipment notifications between GAPP warehouse operations and major retail clients including Walmart. The system processes inbound EDI 940 warehouse shipping orders, automatically transforming them into warehouse pick orders with real time inventory allocation, eliminating manual data entry and reducing processing time from hours to minutes. Upon shipment completion, the system automatically generates and transmits EDI 945 warehouse shipping advice confirmations to clients and EDI 856 advance ship notices to both customers and their upstream suppliers.",
      footerLink: [

      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc
const achievementSection = {
  title: emoji("Courses and Certifications"),
  subtitle:
    "",

  achievementsCards: [
    {
      title: "Harvard - Fundamentals of TinyML",
      subtitle:
        "TinyML is at the intersection of embedded Machine Learning (ML) applications, algorithms, hardware, and software. TinyML differs from mainstream machine learning (e.g., server and cloud) in that it requires not only software expertise, but also embedded-hardware expertise.",
      image: require("./assets/images/harvardLogo.png"),
      imageAlt: "Havard Logo",
      footerLink: [
        {
          name: "HavardX TinyML1 - Completed October 29th, 2023",
          url: "https://www.harvardonline.harvard.edu/course/fundamentals-tinyml"
        }
      ]
    },
    {
      title: "Kaggle - Advanced SQL",
      subtitle:
        "Take your SQL skills to the next level.",
      image: require("./assets/images/kaggle-logo.png"),
      imageAlt: "Havard Logo",
      footerLink: [
        {
          name: "Issued by Alexis Cook on August 11, 2024",
          url: "https://utfs.io/f/8dc6ec9c-1d74-4507-8478-44db4ed411e5-62ymtb.png"
        }
      ]
    },
    {
      title: "Kaggle - Python",
      subtitle:
        "Learn the most important language for data science.",
      image: require("./assets/images/kaggle-logo.png"),
      imageAlt: "Havard Logo",
      footerLink: [
        {
          name: "Issued by Colin Morris on August 11, 2024",
          url: "https://utfs.io/f/ca516c7c-0555-488e-920f-b21bb1ca2e4b-17bn6b.png"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section
const blogSection = {
  title: "Personal Projects",
  subtitle:
    "",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "",
      title: "",
      description:
        ""
    },
    {
      url: "",
      title: "",
      description:
        ""
    },
    {
      url: "",
      title: "",
      description:
        ""
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections
const talkSection = {
  title: "YouTube",
  subtitle: emoji(
    ""
  ),

  talks: [
    {
      title: "Meet Stefon Alfaro",
      subtitle: "Introduction to Stefon Alfaro",
      slides_url: "",
      event_url: "https://www.youtube.com/watch?v=AWINxI0xUHI"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Hire Me"),
  subtitle:
    "My rate for ad-hoc hourly work is $50 USD/hr. If you have specific projects such as wanting an eCommerce website, or implementing EDI X12 for a new trading partner I can give a project total.",
  email_address: "stefonalfaro@gmail.com"
};

// Twitter Section
const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
