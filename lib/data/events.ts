export type EventItem = {
  slug: string;
  title: string;
  date: string; // ISO date "2026-08-22" or month-only "2026-08"
  time?: string; // e.g. "3:00 PM – 6:00 PM"
  location: string;
  society?: "PES" | "CS" | "RAS" | "WIE" | "Branch";
  tags: string[];
  summary: string;
  description: string[]; // paragraphs
  cover?: string; // path under /public, e.g. "/events/pcb-workshop.jpg"
  gallery?: string[]; // additional asset paths
  registerUrl?: string;
  status: "upcoming" | "past";
  speaker?: string;
  poster?: string; // full portrait poster, shown uncropped on the detail page and spotlight
  speakerNote?: { quote: string; author: string };
  topics?: string[]; // session outline, titles only
  slides?: boolean; // has a deck at /events/<slug>/slides
};

export const events: EventItem[] = [
  {
    slug: "beyond-classical-computing",
    title: "Beyond Classical Computing: The Quantum World",
    date: "2026-12-02",
    time: "7:45 PM NPT · 9:00 AM EST",
    location: "Online via Zoom",
    society: "Branch",
    tags: ["Guest Lecture", "Quantum Computing", "Webinar", "MIT"],
    speaker: "Max Hays, Research Scientist at MIT (RLE, EQuS Group)",
    summary:
      "What comes after AI? A beginner-friendly guest lecture by Max Hays (MIT) on qubits, superposition, entanglement, quantum algorithms and how quantum computing could shape the future of AI and technology.",
    description: [
      "What comes after AI? Could quantum computing be the next frontier?",
      "Get ready for “Beyond Classical Computing: The Quantum World,” a beginner-friendly guest lecture introducing the fascinating world of quantum computing. Explore foundational concepts such as qubits, superposition, entanglement, and quantum algorithms, and discover how quantum computing could shape the future of AI and technology.",
      "Speaker: Max Hays, Research Scientist at MIT, Research Laboratory of Electronics, Engineering Quantum Systems (EQuS) Group.",
      "No prior knowledge of quantum computing required. Open to undergraduate students across Nepal.",
      "The lecture took place on December 2, 2026, at the announced time, 7:45 PM NPT (9:00 AM EST), on Zoom. It drew 180+ registrations, including 80+ from outside Nepal.",
      "Organized by IEEE Student Branch, Kathmandu University.",
    ],
    cover: "/events/2026/quantum/cover.jpg",
    gallery: [
      "/events/2026/quantum/webinar/webinar-1.jpg",
      "/events/2026/quantum/webinar/webinar-2.jpg",
      "/events/2026/quantum/webinar/webinar-3.jpg",
      "/events/2026/quantum/webinar/webinar-4.jpg",
    ],
    slides: true,
    poster: "/events/2026/quantum/poster.jpg",
    speakerNote: {
      quote:
        "People should feel free to interrupt me. I much prefer a conversation to just lecturing.",
      author: "Max Hays",
    },
    topics: [
      "What is a quantum computer?",
      "Why do we care?",
      "History of quantum computing",
      "The building blocks of computers: bits and qubits",
      "Overview of superconducting circuit qubits",
      "Charge and flux qubits: transmon and fluxonium",
      "Superconducting quantum computers",
      "The weirdness of superposition",
      "Why do we want a quantum computer?",
      "Hardware for quantum computers",
      "Two types of errors: bit flips and phase flips",
      "Outline: how can we make better qubits?",
      "Let's hear from Doctor Quantum",
      "Quantum computing with photons",
      "Why does all this weirdness make quantum computers useful?",
      "Our current computers can't simulate the real (quantum) world",
      "Quantum computers will break encryption protocols, but they will provide unbreakable encryption",
      "Why don't (good) quantum computers already exist?",
      "Error correction: the repetition code",
      "Error correction: the surface code",
      "Types of qubits",
      "In the lab",
    ],
    status: "past",
  },
{
  slug: "sparkgen_kuhs",
  title: "SparkGen at KUHS: Inspiring the Next Generation of Innovators",
  date: "2026-09-03",
  time: "Ongoing outreach",
  location: "Kathmandu University High School",
  society: "Branch",
  tags: ["Outreach", "AI/ML", "Workshop", "Education"],

  summary:
    "A long-term school outreach initiative by IEEE Kathmandu University designed to spark curiosity about AI, Machine Learning, and emerging technologies among the next generation of innovators.",

description: [
  "IEEE Kathmandu University launched SparkGen — Inspiring the Next Generation of Innovators — with its first session at Kathmandu University High School on September 3, 2026.",

  "The session brought together around 30 students from Grades 9–12 for an interactive introduction to Artificial Intelligence and Machine Learning, focusing on how machines learn from data and make predictions.",

  "Students explored AI through real-world examples, followed by a hands-on Linear Regression experiment that introduced predictions, error, Mean Squared Error (MSE), and model improvement.",

  "The session also introduced underfitting, overfitting, and gradient descent, connecting mathematical concepts such as equations, graphs, error, and optimization with real-world Machine Learning.",

  "Rather than being a conventional lecture, the session encouraged students to explore, experiment, and understand AI by doing. It was designed to help students see how the mathematics they learn in the classroom becomes the foundation for technologies shaping the world around them.",

  "The KUHS session marks the beginning of SparkGen's broader school outreach journey — an initiative by IEEE Kathmandu University to bring emerging technologies closer to young minds and inspire students to move from being technology users to becoming technology creators.",

  "Spark curiosity. Explore technology. Build the future."
],

    cover: "/events/2026/sparkgen/kuhs/kuhs_cover.png",
gallery: [
  "/events/2026/sparkgen/kuhs/20260903_111355.jpg",
  "/events/2026/sparkgen/kuhs/20260903_112817.jpg",
  "/events/2026/sparkgen/kuhs/20260903_115110.jpg",
  "/events/2026/sparkgen/kuhs/20260903_125015.jpg",
  "/events/2026/sparkgen/kuhs/PXL_20260903_061741032.jpg",
  "/events/2026/sparkgen/kuhs/PXL_20260903_063048893.jpg",
  "/events/2026/sparkgen/kuhs/PXL_20260903_063829593.jpg",
  "/events/2026/sparkgen/kuhs/PXL_20260903_064417210.jpg",
  "/events/2026/sparkgen/kuhs/PXL_20260903_065014320.jpg",
],
    status: "past",
},
  {
    slug: "sparkgen_malpi",
    title: "SparkGen at Malpi: AI/ML Session for Class 10 Students",
    date: "2026-09-30",
    time: "1-hour session",
    location: "Malpi International School, Panauti",
    society: "Branch",
    tags: ["Outreach", "AI/ML", "Workshop", "Education"],
    summary:
      "Continuing the SparkGen initiative, IEEE KU Student Branch delivered an hour-long introductory session on AI/ML to Class 10 students at Malpi International School, Panauti.",
    description: [
      "On September 30, IEEE KU Student Branch delivered an hour-long session on AI/ML at Malpi International School, Panauti, as a continuation of the SparkGen initiative.",
      "The short, fundamentals-focused lecture aimed to spark curiosity about Artificial Intelligence and Machine Learning among Class 10 students.",
      "Topics covered included a dogs-and-cats classification analogy, real-world applications of AI/ML, and Linear Regression through hands-on math problem solving with lines, slopes, intercepts, weights, and bias.",
      "Students also took part in a live Teachable Machine demo and were introduced to key AI/ML terminology.",
      "Thanks to Sanjay Pahari, Utkrist Neupane, and Safal Shrestha for making the workshop a success, and to the teachers of Malpi International School for providing this opportunity.",
    ],
    cover: "/events/2026/sparkgen/malpi/malpi_7.jpg",
    gallery: [
      "/events/2026/sparkgen/malpi/malpi_1.jpg",
      "/events/2026/sparkgen/malpi/malpi_2.jpg",
      "/events/2026/sparkgen/malpi/malpi_3.jpg",
      "/events/2026/sparkgen/malpi/malpi_4.jpg",
      "/events/2026/sparkgen/malpi/malpi_5.jpg",
      "/events/2026/sparkgen/malpi/malpi_6.jpg",
      "/events/2026/sparkgen/malpi/malpi_8.jpg",
      "/events/2026/sparkgen/malpi/malpi_9.jpg",
    ],
    status: "past",
  },
  {

    slug: "sparkgen",
    title: "SparkGen: AI/ML Workshops for High School Students",
    date: "2026-08",
    time: "Ongoing outreach",
    location: "High schools across Nepal",
    society: "Branch",
    tags: ["Outreach", "AI/ML", "Workshop", "Education"],
    summary:
      "A long-term school outreach initiative designed to spark curiosity about Artificial Intelligence, Machine Learning, and emerging technologies among young minds across Nepal.",
    description: [
      "SparkGen is a long-term school outreach initiative designed to spark curiosity about Artificial Intelligence, Machine Learning, and emerging technologies among young minds across Nepal.",
      "The program brings interactive, high-energy technology sessions directly to high schools, introducing students to concepts that often feel distant or inaccessible. Rather than focusing only on theory, SparkGen encourages students to explore, experiment, question, and build.",
      "Our Vision — To ignite the spark of curiosity in 10,000+ young minds across Nepal and inspire the next generation of technology innovators.",
      "Through school visits, hands-on workshops, interactive demonstrations, and gamified learning experiences, SparkGen aims to transform students from technology users into technology creators.",
      "What Students Explore — Artificial Intelligence & Machine Learning: understanding how machines learn, recognize, predict, and make intelligent decisions.",
      "Internet of Things — Connecting sensors, devices, and the physical world to digital intelligence.",
      "Cloud Computing — Discovering the infrastructure powering modern applications and digital services.",
      "Robotics & Automation — Bringing programming and logic to life through physical systems.",
      "Cybersecurity & Data Privacy — Understanding how we protect our digital world.",
      "Sustainable Technology — Exploring how technology can help build a cleaner and more sustainable future.",
      "Beyond a Workshop — SparkGen is not designed as a one-time lecture. It is envisioned as a continuing technology outreach program that grows with schools and students.",
      "The initiative aims to establish a presence in 30+ school computer labs, providing students with continued opportunities to explore AI/ML and emerging technologies through accessible learning resources and a gamified learning platform.",
      "The SparkGen Philosophy — Spark curiosity. Explore technology. Build the future.",
      "Every student begins with a question. SparkGen aims to give them the tools, exposure, and confidence to turn that curiosity into creation.",
      "SparkGen — From Curious Minds to Future Innovators.",
    ],
    cover: "/events/2026/sparkgen/SparkGen.png",
    status: "upcoming",
  },
  {
    slug: "know-the-labs",
    title: "Get to Know KU Research Labs",
    date: "2026-08",
    time: "Short-form series",
    location: "Kathmandu University Research Labs",
    society: "Branch",
    tags: ["Research", "Labs", "Video", "Podcast"],
    summary:
      "A short-video and podcast series introducing Kathmandu University research laboratories and highlighting ongoing research and innovation across campus.",
    description: [
      "Get to Know KU Research Labs is an IEEE KU initiative that brings the university’s research ecosystem closer to students through short videos and conversations.",
      "The series visits laboratories across Kathmandu University and shares accessible introductions to the people, facilities, and projects that shape research on campus.",
      "Alongside the short-video format, the initiative includes a podcast focused on ongoing research and innovation at Kathmandu University, featuring researchers, faculty, and student innovators.",
      "By combining visual lab profiles with thoughtful discussion, the program aims to demystify research pathways, encourage interdisciplinary curiosity, and help students discover where they can contribute.",
      "Whether you are exploring a first research interest or looking for collaborators, Get to Know KU Research Labs offers a clear window into the work happening across the university.",
    ],
    cover: "/events/2026/Know-The-Labs/get_to_labs.jpg",
    status: "upcoming",
  },
  {
    slug: "research-and-project-initiation",
    title: "Research and Project Initiation",
    date: "2026-08",
    location: "Kathmandu University",
    society: "Branch",
    tags: ["Research", "Projects", "Mentorship", "Innovation"],
    summary:
      "A structured program to help students begin research work and technical projects with guidance, peer collaboration, and clear next steps.",
    description: [
      "Research and Project Initiation is an IEEE KU program designed to help students move from curiosity to concrete research and project work.",
      "The initiative supports participants in identifying meaningful problem statements, forming teams, connecting with mentors, and outlining practical plans for early-stage research and engineering projects.",
      "Through guided sessions and collaborative discussion, students gain exposure to research culture, project planning, and interdisciplinary problem-solving within the Kathmandu University community.",
      "Whether the goal is a laboratory contribution, an independent technical prototype, or a longer-term research pathway, the program provides a formal starting point for serious student-led work.",
    ],
    cover: "/events/2026/research-project/research-project.jpg",
    status: "upcoming",
  },
  {
    slug: "hackforuhc-2026",
    title: "HackForUHC: Digital Innovation for openIMIS, HIB, and SSF",
    date: "2026-06-18",
    time: "9:00 AM onwards",
    location: "Aagantuk Resort, Dhulikhel",
    society: "Branch",
    tags: ["Hackathon", "Digital Health", "openIMIS", "Healthcare"],
    summary:
      "IEEE KU Student Branch supported HackForUHC 2026 as a Community Partner, bringing developers, engineers, and innovators together to build digital solutions for Nepal's health financing and Universal Health Coverage ecosystem.",
    description: [
      "HackForUHC 2026 brought together developers, engineers, data scientists, and health informatics innovators to build practical digital solutions for Nepal's health financing and Universal Health Coverage ecosystem.",
      "The hackathon focused on the open-source openIMIS platform and its integration with the Health Insurance Board (HIB) and Social Security Fund (SSF), addressing real-world challenges in financial reconciliation, provider and benefit management, and clinical compliance.",
      "Track 1: The SSF Expansion & Financial Loop — Build a reconciliation engine linking openIMIS claims with SOSYS payment logs to track successful, partial, and anomalous transfers.",
      "Track 2: The HIB Smart System Track — Create a dynamic registry mapping benefit packages to authorized providers to prevent invalid claims.",
      "Track 3: The Clinical Compliance & Standards Core — Validate ICD codes against billed drugs and procedures during claim entry, and check clinical sequences against national Standard Treatment Protocols to assess care legitimacy before claim submission.",
      "The event was organized by the Health Informatics Lab (HI Lab), supported by GIZ, with HIB and the Social Security Fund as technical collaborators, TinkerTechnology and Travelling Technology as technology partners, and IEEE KU Student Branch as the Community Partner.",
    ],
    cover: "/events/2026/openimis-health-innovation-hackathon/20260618_111626.jpg",
    gallery: [
      "/events/2026/openimis-health-innovation-hackathon/IMG-20260619-WA0022.jpg",
      "/events/2026/openimis-health-innovation-hackathon/20260619_184720.jpg",
    ],
    status: "past",
  },
  {
    slug: "exploring-the-horizon",
    title: "Explore the Horizon with Dr. Suyog Shrestha",
    date: "2026-06-23",
    time: "12:00 PM – 3:00 PM",
    location: "NTIC Multipurpose Hall, Kathmandu University",
    society: "Branch",
    tags: ["Guest Lecture", "Particle Physics", "CERN", "Research"],
    summary:
      "An inspiring guest lecture exploring CERN, particle physics, collider technology, and opportunities for Nepalese engineers to contribute to the next generation of global scientific experiments.",
    description: [
      "IEEE KU Student Branch hosted an interactive guest lecture, “Engineering the Universe: Why Nepal's Engineers Should Be Part of the Next Generation of CERN Experiments,” featuring Dr. Suyog Shrestha, Assistant Professor of Physics at Washington College and Research Scientist with the ATLAS Collaboration at CERN.",
      "The session explored CERN's Large Hadron Collider, the mysteries beyond the Standard Model, the engineering behind collider technology, and the role of advanced computing and research in modern particle physics.",
      "The talk also highlighted Nepal's growing engagement with CERN and emerging opportunities for Nepalese engineers, students, and researchers to contribute to global scientific collaborations.",
      "The session brought together participants from diverse academic disciplines, including Mathematics, Applied Physics, Computer Science and Engineering, and Electrical Engineering, and concluded with an engaging Q&A session where Dr. Shrestha addressed students' questions and curiosities.",
      "As part of the program, participants also visited Kathmandu University's High Performance Computing (HPC) Room, providing an opportunity to explore the university's computational infrastructure and its role in research and scientific computing.",
      "IEEE KU Student Branch was also honored by the presence of Prof. Dr. Bal Krishna Bal, Associate Dean of the School of Engineering, Kathmandu University, whose encouraging opening remarks emphasized the importance of building stronger connections with global scientific experiments and research communities.",
    ],
    cover: "/events/2026/explore-the-horizon/group-photo.jpg",
    gallery: [
      "/events/2026/explore-the-horizon/20260623_142156.jpg",
      "/events/2026/explore-the-horizon/20260623_142208.jpg",
      "/events/2026/explore-the-horizon/PXL_20260623_083212674.jpg",
      "/events/2026/explore-the-horizon/PXL_20260623_083219536.jpg",
    ],
    status: "past",
  },
];

export function getUpcomingEvents(limit?: number) {
  const upcoming = events
    .filter((e) => e.status === "upcoming")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

export function getPastEvents(limit?: number) {
  const past = events
    .filter((e) => e.status === "past")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return typeof limit === "number" ? past.slice(0, limit) : past;
}

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function formatEventDate(iso: string) {
  if (/^\d{4}-\d{2}$/.test(iso)) {
    const [year, month] = iso.split("-").map(Number);
    return new Date(year, month - 1, 1).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  }

  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
