// portfolio-data.js

const portfolioData = {
  personalInfo: {
    name: "<Your Full Name>",
    alias: "Cracked",
    title: "<Your Title> (e.g. Software Developer, Full Stack Developer)",
    location: "Rajasthan, India",
    email: "<your.email@example.com>",
    phone: "<+91 XXXXXXXXXX>",
    website: "https://yourwebsite.com",
    resumeUrl: "resume.pdf",
    avatarColor: "linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)" // Modern gradient color for custom avatar background
  },
  
  aboutMe: {
    description: "I am a developer who enjoys building software, solving technical problems, and understanding how systems work. I like creating projects from scratch and focusing on practical implementation rather than simply using existing solutions. I enjoy both software development and game development, with an interest in cloud technologies and backend systems."
  },
  
  skills: {
    "Languages": [
      { name: "JavaScript", icon: "fab fa-js" },
      { name: "Python", icon: "fab fa-python" },
      { name: "SQL (MySQL)", icon: "fas fa-database" }
    ],
    "Backend": [
      { name: "Node.js", icon: "fab fa-node-js" },
      { name: "REST APIs", icon: "fas fa-network-wired" }
    ],
    "Cloud & AWS": [
      { name: "AWS", icon: "fab fa-aws" },
      { name: "EC2", icon: "fas fa-server" },
      { name: "S3", icon: "fas fa-hdd" },
      { name: "IAM", icon: "fas fa-shield-alt" },
      { name: "EBS", icon: "fas fa-sd-card" },
      { name: "VPC", icon: "fas fa-network-wired" },
      { name: "Cloud Fundamentals", icon: "fas fa-cloud" }
    ],
    "Database": [
      { name: "MySQL", icon: "fas fa-database" }
    ],
    "Game Development": [
      { name: "JavaScript Game Development", icon: "fas fa-gamepad" },
      { name: "HTML5 Canvas", icon: "fas fa-paint-brush" },
      { name: "Blender", icon: "fas fa-cubes" }
    ],
    "Tools": [
      { name: "Visual Studio Code", icon: "fas fa-code" },
      { name: "Git", icon: "fab fa-git-alt" },
      { name: "GitHub", icon: "fab fa-github" },
      { name: "Windows 11", icon: "fab fa-windows" },
      { name: "Linux (Ubuntu)", icon: "fab fa-linux" }
    ]
  },
  
  projects: [
    {
      title: "Portfolio Website",
      description: "A static portfolio website showcasing projects, skills, and experience.",
      techStack: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "2D JavaScript Game",
      description: "A tile-based game built using JavaScript and HTML5 Canvas with custom game objects, player movement, sprite animations, and collision handling.",
      techStack: ["JavaScript", "HTML5 Canvas"]
    },
    {
      title: "Windows Live Wallpaper Application",
      description: "A Windows application that renders animated wallpapers without relying on Electron.",
      techStack: ["JavaScript", "Windows APIs"]
    },
    {
      title: "Blender Animations",
      description: "Created cinematic intros and advertisements using Blender with a focus on lighting, animation, rendering, and scene composition.",
      techStack: ["Blender"]
    }
  ],
  
  experience: [
    {
      role: "Software Development Intern",
      company: "<Company Name>",
      duration: "<Month YYYY – Present>",
      responsibilities: [
        "Working on backend development.",
        "Building practical software solutions.",
        "Working with AWS services.",
        "Database operations using MySQL.",
        "JavaScript development."
      ]
    }
  ],
  
  education: [
    {
      degree: "<Degree Name>",
      institution: "<Institution Name>",
      duration: "<Year - Year>"
    }
  ],
  
  certifications: [
    "<Certification 1>",
    "<Certification 2>",
    "<Certification 3>"
  ],
  
  technologies: [
    "JavaScript", "Node.js", "Python", "MySQL", "AWS", "Git", "GitHub", "HTML", "CSS", "Blender", "Linux", "Windows"
  ],
  
  interests: [
    "Software Development", "Backend Development", "Cloud Computing", "Game Development", "3D Graphics", "System Design"
  ],
  
  languages: [
    "English", "Hindi", "<Other Language>"
  ],
  
  socialLinks: {
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-profile",
    youtube: "https://youtube.com/@Balti",
    twitter: "https://x.com/your-username",
    instagram: "https://instagram.com/your-username",
    discord: "your-discord-username"
  }
};
