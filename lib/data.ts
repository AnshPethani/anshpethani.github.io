import { withBasePath } from "@/lib/basePath";

/*
 * Every fact on the site comes from website-content.md (Dec 20, 2026).
 * Do not add a skill, number, link, or claim that is not in that file.
 *
 * Open item: public/resume.pdf should be replaced with the newest master CV
 * (SWE, AI, or Robotics, still undecided). The path does not change. The PDF
 * lists a phone number, which the site itself omits on purpose; see
 * components/ContactSection.tsx.
 */

export type Role = {
  company: string;
  title: string;
  /** Company homepage. Rendered as an external link on the company name. */
  url?: string;
  period: string;
  location?: string;
  bullets: string[];
  /** Tech pills. Omitted on `tier: "earlier"` roles by design. */
  tech?: string[];
  /** `main` roles get full cards; `earlier` roles render compact and tag-free. */
  tier: "main" | "earlier";
};

export type Education = {
  institution: string;
  url?: string;
  degree: string;
  /** Pre-formatted because the two schools use different scales (4.0 vs 10). */
  grade: string;
  period: string;
  coursework: string[];
};

export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  name: string;
  year: string;
  /** One or more paragraphs. */
  summary: string[];
  /** Measured outcomes. Only set when the content file lists them. */
  results?: string[];
  tech: string[];
  /** Only links listed in the content file. None exist for the others. */
  links?: ProjectLink[];
  tier: "featured" | "other";
};

export type Publication = {
  authors: string;
  year: string;
  title: string;
  /** Venue, volume, pages, publisher. Rendered in italics after the title. */
  venue: string;
  url: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const roles: Role[] = [
  {
    company: "iEXCEL Lab, CS Department, NC State University",
    title: "Research Associate",
    url: "https://sites.google.com/ncsu.edu/draditimallavarapu",
    period: "Aug 2026 to Present",
    location: "Raleigh, NC",
    tier: "main",
    bullets: [
      "Sharing the lead on a project with another Master's student. I make database and API design decisions, build test suites, manage CI/CD, and work with the university library on data and deployment. We delivered the first milestone.",
      "Built a modular BERTopic pipeline that benchmarks 5 embedding models on more than 66,000 publications, scored on coherence, diversity, and an LLM evaluation. The results guide model selection for a 20 year collaboration study and are deployed as interactive tools. A general purpose model scored better than the one built for scientific text.",
      "Mentoring six undergraduates as they build skills, make decisions, and meet deadlines.",
      "Integrating pretrained computer vision pipelines for multiple species into existing backend and frontend architectures.",
    ],
    tech: ["BERTopic", "Embeddings", "Computer Vision", "Backend", "CI/CD", "GenAI", "Python", "Git"],
  },
  {
    company: "IEC Lab, CS Department, NC State University",
    title: "Research Associate",
    url: "https://www.ieclab.org/",
    period: "Aug 2025 to Aug 2026",
    location: "Raleigh, NC",
    tier: "main",
    bullets: [
      "Developed Python ETL pipelines that parse and clean CSV, XML, and JSON records and resolve conflicts between them. I also engineered features as part of those pipelines.",
      "Built and optimized a Python pipeline that uses an LLM to generate quizzes from student responses.",
      "Researched embedding models, worked with NV-Embed-v2, and evaluated the models with K-Means clustering.",
      "Documented current state and future state workflows and validated solutions against regulatory requirements.",
    ],
    tech: ["Python", "ETL", "LLMs", "NV-Embed-v2", "K-Means", "Feature Engineering", "GenAI", "Git"],
  },
  {
    company: "IoTIoT",
    title: "AI Development Intern",
    url: "https://iotiot.in/",
    period: "Jan 2025 to Jul 2025",
    location: "India",
    tier: "main",
    bullets: [
      "Developed AI and ML systems, including an offline chatbot that runs locally (Ollama, Flask, Tauri, Rust), a Hugging Face model fine tuned for zero shot voice cloning, and image detection models in TensorFlow and Keras.",
      "Built a Google A2A (Agent to Agent) wrapper that connects WhatsApp through MCP (Model Context Protocol). I also built generative AI apps with the Gemini and OpenAI APIs and wrote AI blog posts about what I learned.",
    ],
    tech: ["Ollama", "Flask", "Tauri", "Rust", "TensorFlow", "Keras", "Hugging Face", "Gemini API", "MCP", "A2A"],
  },
  {
    company: "DeepKlarity",
    title: "Python Backend and AI Development Intern",
    url: "https://deepklarity.com/",
    period: "Sep 2024 to May 2025",
    location: "India",
    tier: "main",
    bullets: [
      "Built ML and AI solutions, including YOLOv11 image detection models (dog nose and cat face) and generative AI chatbots for blog generation and RAG over documents, PDFs, and images.",
      "Built and deployed apps in several domains with Python and generative AI. They include a Gmail addon that assesses email risk, an AutoEDA tool that analyzes data from PDFs, and a data analytics platform with an admin dashboard.",
      "Designed and built full stack web apps with React, JavaScript, FastAPI, and PostgreSQL, including REST APIs and AI features that improved automation, scalability, and usability for clients.",
    ],
    tech: ["YOLOv11", "RAG", "FastAPI", "ReactJS", "PostgreSQL", "GenAI", "Git"],
  },
  {
    company: "Hueb",
    title: "Technical Intern",
    url: "https://www.hueb.com/",
    period: "Nov 2023 to Dec 2023",
    location: "Remote",
    tier: "earlier",
    bullets: ["Tested an iOS app and improved user journeys."],
  },
  {
    company: "L&T Technology Services",
    title: "Technical Intern",
    url: "https://www.ltts.com",
    period: "Sep 2023 to Nov 2023",
    location: "Mumbai, India",
    tier: "earlier",
    bullets: ["Explored IoT systems, ran market research, and generated sales leads."],
  },
];

export const mainRoles = roles.filter((role) => role.tier === "main");
export const earlierRoles = roles.filter((role) => role.tier === "earlier");

export const education: Education[] = [
  {
    institution: "North Carolina State University",
    url: "https://www.ncsu.edu",
    degree: "Master of Computer Science",
    grade: "GPA 4.0 / 4.0",
    period: "Aug 2025 to May 2027",
    coursework: [
      "Design and Analysis of Algorithms",
      "Neural Networks and Deep Learning",
      "Automated Learning and Data Analysis",
      "Software Engineering",
      "Parallel Systems",
      "Computer and Network Security",
      "Advanced Robotics",
    ],
  },
  {
    institution: "Vellore Institute of Technology",
    url: "https://vit.ac.in",
    degree: "B.Tech in Information Technology",
    grade: "CGPA 8.91 / 10",
    period: "Sep 2021 to May 2025",
    coursework: [
      "Artificial Intelligence",
      "Machine Learning",
      "Cloud Computing",
      "Big Data",
      "Information Security",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C", "C++", "SQL", "Bash"],
  },
  {
    category: "AI and ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Hugging Face",
      "OpenAI API",
      "Gemini API",
      "Ollama",
      "NumPy",
      "Pandas",
      "OpenCV",
      "Ultralytics YOLO",
    ],
  },
  {
    category: "AI techniques",
    items: [
      "RAG",
      "Embeddings",
      "Fine-tuning",
      "Agentic workflows (A2A, MCP)",
      "LLM tool calling",
      "Structured LLM outputs",
      "Evaluation harnesses",
      "Error analysis",
      "Baseline comparisons",
      "Feature engineering",
    ],
  },
  {
    category: "Computer vision",
    items: [
      "Object detection",
      "Multi-object tracking",
      "Depth estimation",
      "Multi-camera geometry",
      "CNNs",
      "Image annotation",
      "ONNX",
      "TensorRT",
      "NVIDIA Jetson",
    ],
  },
  {
    category: "Performance",
    items: ["CUDA", "MPI", "OpenMP", "AVX2", "PySpark", "Roofline analysis", "Benchmarking"],
  },
  { category: "Robotics", items: ["ROS 2", "Gazebo", "Nav2", "slam_toolbox", "TurtleBot3"] },
  {
    category: "Frontend",
    items: ["React", "HTML", "CSS", "Component design", "Application state", "Accessibility"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Flask", "Node.js", "REST APIs", "API design", "Data modeling"],
  },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "Firebase Firestore", "ChromaDB"] },
  {
    category: "Tools",
    items: [
      "Git",
      "GitHub",
      "CI/CD",
      "Docker",
      "Linux",
      "Slurm",
      "Postman",
      "VS Code",
      "Jupyter",
      "pytest",
      "End-to-end testing",
      "Instrumentation",
      "Rust",
      "Tauri",
      "MATLAB",
      "LaTeX",
    ],
  },
  { category: "AI coding", items: ["Cursor", "Claude Code"] },
  {
    category: "Security",
    items: [
      "TCP/IP",
      "DNS",
      "Firewalls",
      "AES-GCM",
      "Diffie-Hellman",
      "Censys",
      "Amandroid",
      "Flatpak and Flatseal",
    ],
  },
  {
    category: "Ways of working",
    items: ["Agile and sprints", "GitHub branching", "Pull requests", "Code reviews"],
  },
];

export const projects: Project[] = [
  {
    name: "Language-Model-Guided Object Search",
    year: "2026",
    tier: "featured",
    summary: [
      "Robotics final project at NC State, built in a team of two with Kristika Sedai. A simulated TurtleBot3 searches a known six room house for household objects from a plain English command such as \"find me food.\" A language model turns the command into target objects and a likelihood score for each room. Its output has to follow a strict JSON format, backed by validity checks, one retry, and a keyword fallback. A planner then picks the next room by weighing that score against Nav2 travel cost and a search cost. The robot drives to viewpoints, spins, detects the target, and touches it.",
      "I led the team and built the language model grounding and checks, the scene graph, the detectors, the task manager, and the trial runner. I also analyzed experiments 1 to 3 and wrote the report.",
    ],
    results: [
      "With Gemini and the scene graph, the right room ranked first on 88.5% of 39 labeled commands. A keyword table managed 76.9% and a local Llama 3.1 8B model 26.9%.",
      "On relational commands Gemini scored 88.9%, compared with 40.7% for the keyword table.",
      "Across 10 placements the median search path was 11.1 m, against 17.4 m for a fixed sweep and 19.3 m for going to the nearest room.",
      "The robot touched the target in 54 of 60 headless trials.",
      "A YOLOv8n detector found none of the four test objects in the simulated images. So every experiment uses an oracle detector, and the report says so.",
    ],
    tech: ["Python", "ROS 2", "Gazebo", "Nav2", "Gemini API", "Ollama (Llama 3.1 8B)", "YOLOv8n (ONNX)", "pytest"],
    links: [
      { label: "GitHub", url: "https://github.com/AnshPethani/semantic-room-search" },
      { label: "Demo", url: "https://drive.google.com/file/d/1ifh8EdG3mAbWdQ6Euhs_pulwZ37QsaRf/view" },
    ],
  },
  {
    name: "Outlier-Aware Mixed-Precision INT8 GEMM",
    year: "2026",
    tier: "featured",
    summary: [
      "Parallel Systems final project at NC State, built with Yashvi Shah. INT8 matrix multiplication is fast, but it loses accuracy when a few channels hold outlier values. The project measures how much speed it costs to keep a small share of channels in FP16. It has an FP32 baseline, a naive INT8 baseline, and a mixed precision kernel with a configurable outlier threshold and kept channel fraction. Each was built once for the CPU with OpenMP and AVX2 and once for the GPU with CUDA.",
      "I built the whole CPU lane.",
    ],
    results: [
      "On the CPU at 2048 square with 5% of channels in FP16, scalar code ran at 5.5 GFLOP/s. AVX2 reached 84.4 on one thread (15.3x) and 908.5 on 16 threads (165x).",
      "Profiling showed the INT8 stage took 81% of CPU time. A register blocked micro kernel cut total time by 6% to 7% at 4096 square.",
      "Naive INT8 had a relative error of 0.07. Keeping 5% of channels in FP16 cut that error 41 times, and keeping 10% cut it 43 times, on both CPU and GPU.",
      "Keeping 10% of channels in FP16 cost about 6% of throughput on the CPU and about 20% on the GPU.",
      "On the GPU, padding the shared memory tile removed a 9 way bank conflict and cut total time by 27% to 35%.",
    ],
    tech: ["C++", "OpenMP", "AVX2", "CUDA (dp4a, FP16)", "cuBLAS", "Nsight", "Slurm", "Python"],
    links: [{ label: "GitHub", url: "https://github.com/yashvinshah/outlier-aware-gemm" }],
  },
  {
    name: "Sparse and Dense Linear Algebra Performance Engineering",
    year: "2026",
    tier: "featured",
    summary: [
      "Parallel Systems homeworks 1 to 4 and the midterm at NC State. Each of the five assignments asks how close a kernel can get to the limits of the machine, and what stops it. I wrote sparse matrix vector multiply (SpMV) in MPI, in OpenMP with AVX2, in CUDA, and in PySpark. Then I took dense matrix multiply (GEMM) from a naive loop through cache tiling, threading, and vectorization to a 2D MPI SUMMA version. Every run was checked against a sequential baseline.",
    ],
    results: [
      "MPI SpMV matched the baseline in all 60 runs, with a 19.4x speedup on 16 ranks for roadNet-CA.",
      "OpenMP and AVX2 SpMV peaked at 21.3 GFLOP/s, under 3% of compute peak. STREAM bandwidth and a roofline showed it is memory bound.",
      "CUDA SpMV reached 65.8 GFLOP/s and 97% of peak DRAM throughput on pkustk14.",
      "Broadcast SpMV on Spark ran 2.2x to 5.1x faster than a join, but Spark was still roughly 1,000x to 34,000x slower than the compiled versions.",
      "GEMM went from 0.17 to 0.61 GFLOP/s as a naive loop to a median 1,003.8 GFLOP/s on one node with tiling, OpenMP, and AVX2. Cache tiling alone cut L1 read misses from 269 million to 17.3 million.",
      "MPI SUMMA reached 2,820 GFLOP/s on 16 ranks. Efficiency was 0.715 as communication grew from 22% to 46% of runtime.",
    ],
    tech: ["C", "MPI", "OpenMP", "AVX2", "CUDA C", "PySpark", "Nsight Compute", "cachegrind", "perf", "STREAM", "roofline", "Slurm"],
  },
  {
    name: "Robot Localization with a Particle Filter",
    year: "2026",
    tier: "featured",
    summary: [
      "Advanced Robotics Project 3 at NC State. A simulated TurtleBot3 in a Gazebo house works out where it is with Monte Carlo localization, using a known map and 2D LiDAR. I made the map with slam_toolbox, then wrote the odometry motion model, the likelihood field sensor model, and the particle filter.",
      "For global localization the filter starts with 15,000 particles spread over the whole map. It predicts with odometry, weights particles against the LiDAR scan, and resamples with low variance resampling. As the cloud converges, the particle count shrinks toward 1,000. The log weights are scaled so the filter does not collapse onto a few particles after one scan. The motion model, sensor model, and filter helpers are plain NumPy with unit tests.",
    ],
    tech: ["Python", "NumPy", "SciPy", "ROS 2", "Gazebo", "slam_toolbox", "nav2_map_server", "RViz"],
    links: [
      { label: "Localization demo", url: "https://drive.google.com/file/d/1sDs-jbN5GhV4T3Pc1YQCn5jyd1JDu1b4/view" },
    ],
  },
  {
    name: "Robot Wall Following with Reinforcement Learning",
    year: "2026",
    tier: "featured",
    summary: [
      "Advanced Robotics Project 2 at NC State. I taught a simulated TurtleBot3 to follow walls in a Gazebo maze from LiDAR, using tabular reinforcement learning. I started with a hand built Q table policy over 11 states. Then I replaced it with a 625 state encoding (four LiDAR sectors, five distance bins each) and trained both Q learning and SARSA with epsilon greedy exploration.",
      "The reward combines wall tracking, safety penalties near obstacles, and large penalties for crashing, stalling, or losing the wall. Both learned policies completed all five required wall following scenarios, and a reward plot compares the two algorithms.",
    ],
    tech: ["Python", "NumPy", "ROS 2", "Gazebo", "TurtleBot3", "2D LiDAR", "Q-learning", "SARSA"],
    links: [
      { label: "Q-learning demo", url: "https://drive.google.com/file/d/16iIJG_xfGZ4gRdzR5I6rP0PBskrlRMin/view" },
      { label: "SARSA demo", url: "https://drive.google.com/file/d/1r2U1C8FrMmgn6Nggf0ZwSHIk6g21aQrj/view" },
    ],
  },
  {
    name: "Hungry Wolf: Gamified Food Delivery Platform",
    year: "2025",
    tier: "featured",
    summary: [
      "Software Engineering course project, built by a team of four with Yashvi Shah, Smita Naik, and Purtee Mahajan. It is a food ordering platform for four groups of users (customers, restaurants, delivery partners, and admins). The team shipped onboarding for every role, an order flow with real time tracking, menu and profile tools, a manual feedback system, and a meal donation program.",
      "I built the delivery module end to end, including the backend routes, the models, and the order management screens. I also tested and integrated the final build and fixed the CI/CD pipeline.",
    ],
    tech: ["TypeScript", "ReactJS", "React Query", "Node.js", "Express.js", "REST APIs", "Firebase", "CI/CD"],
    links: [{ label: "GitHub", url: "https://github.com/yashvinshah/SE_2025_projects/tree/main/proj2" }],
  },
  {
    name: "Intrusion Detection for the Internet of Vehicles CAN Bus",
    year: "2024",
    tier: "featured",
    summary: [
      "An attack detection study on CAN bus traffic from connected vehicles. I benchmarked and tuned 12 machine learning and deep learning models on a dataset of 1.4 million instances, using SMOTE to handle the class imbalance.",
    ],
    tech: ["Python", "TensorFlow", "Scikit-learn", "imbalanced-learn (SMOTE)", "Pandas", "NumPy"],
  },
  {
    name: "Network and Application Security Analysis",
    year: "2026",
    tier: "featured",
    summary: [
      "Computer and Network Security mini projects 1 to 4 at NC State. I built an encrypted file transfer tool, then broke it with a Diffie-Hellman man in the middle proxy and a Logjam style attack on a weak prime.",
      "I audited NC State's public network footprint from existing Censys data, with no active scanning, and found 87 hosts exposing PostgreSQL to the internet. In a lab VM I showed X11 keylogging and a home directory sandbox escape against Flatpak apps. I also ran Amandroid taint analysis on 10 Android apps, and for two of them I checked its results against emulator runs and decompiled code.",
    ],
    tech: ["Python", "TCP sockets", "PyCryptodome (AES-GCM, PBKDF2)", "Diffie-Hellman", "Censys", "Flatpak", "Flatseal", "Amandroid", "jadx", "Bash", "LaTeX"],
  },
  {
    name: "ROS 2 Turtlesim and TurtleBot3 Simulation",
    year: "2026",
    tier: "other",
    summary: [
      "A ROS 2 Python package that draws the NCSU \"N\" in turtlesim with closed loop proportional control, in 40.05 seconds against a 120 second limit. I also set up TurtleBot3 mapping and Nav2 navigation in Gazebo and RViz.",
    ],
    tech: ["ROS 2", "Python", "Gazebo", "Nav2", "RViz"],
  },
  {
    name: "NBA/ABA Statistics and Future Predictions",
    year: "2025",
    tier: "other",
    summary: [
      "Applied association mining and machine learning models to NBA and ABA statistics to analyze and predict game and player outcomes.",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
  },
  {
    name: "Real-Time Analysis of Web-Scraped Data",
    year: "2024",
    tier: "other",
    summary: [
      "A PySpark and Hadoop app that analyzes web scraped data in 5 second batches and redraws its graphs live.",
    ],
    tech: ["Python", "PySpark", "Spark Streaming", "Hadoop"],
    links: [{ label: "GitHub", url: "https://github.com/AnshPethani/Spark-Streaming" }],
  },
  {
    name: "Socket Programming Chat App",
    year: "2023",
    tier: "other",
    summary: ["A TCP chat app in Python that runs across multiple machines."],
    tech: ["Python", "TCP sockets"],
    links: [{ label: "GitHub", url: "https://github.com/AnshPethani/Socket-Prgm" }],
  },
  {
    name: "Unmanned Ground Rover",
    year: "2023",
    tier: "other",
    summary: ["Camera integration and a snake detection model for a rover built on Arduino and Jetson."],
    tech: ["Python", "Arduino", "Jetson", "Computer Vision"],
  },
  {
    name: "ISMAFDS",
    year: "2023",
    tier: "other",
    summary: ["A website for a math symposium at VIT Vellore, built from a template."],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery"],
  },
];

export const featuredProjects = projects.filter((project) => project.tier === "featured");
export const otherProjects = projects.filter((project) => project.tier === "other");

export const publications: Publication[] = [
  {
    authors: "Pethani, A., Nallakaruppan, M. K.",
    year: "2024",
    title: "Electronic Copyright and Legal Application Regarding Non-Fungible Tokens (NFTs)",
    venue: "Springer, Advances in Intelligent Systems and Computing, vol. 1457.",
    url: "https://doi.org/10.1007/978-981-97-2321-8_17",
  },
  {
    authors: "Nallakaruppan, M. K., Pethani, A., Pelusi, D.",
    year: "2025",
    title: "Data Security in the Age of Marketing: Safeguarding Customer Information and Compliance",
    venue: "Emerald Publishing, Data Engineering for Data-driven Marketing, pp. 165-178.",
    url: "https://doi.org/10.1108/978-1-83662-326-720251022",
  },
];

export const social = {
  email: "anshpethani@gmail.com",
  linkedin: "https://www.linkedin.com/in/pethaniansh25/",
  github: "https://github.com/AnshPethani",
} as const;

/**
 * Opens a Gmail compose window in the browser instead of handing off to
 * whatever mail client the visitor's OS has registered for `mailto:`.
 */
export const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  social.email,
)}`;

export const resumeUrl = withBasePath("/resume.pdf");

/**
 * Half-body crop from assets/portrait-original.jpeg, exported at 720×960 (3:4)
 * so it matches the hero frame. `images.unoptimized` means Next ships this
 * file untouched — replace public/portrait.png to change the photo.
 *
 * Prefixed by hand: with `images.unoptimized` (required by GitHub Pages),
 * next/image passes the src straight through without applying basePath.
 */
export const portraitUrl = withBasePath("/portrait.png");
