export const portfolioData = {
  name: "Syed Ghulam Moeen Ud Din Shah Banoori",
  title: "AI Engineer | Agentic AI Developer | RAG Systems Engineer",
  location: "Peshawar, Pakistan",
  email: "banoorimoeen@gmail.com",
  linkedin: "https://linkedin.com/in/syed-ghulam-moeen-ud-din-banoori",
  github: "#", // User to update
  about: "AI Engineer specializing in Agentic AI systems, Retrieval-Augmented Generation (RAG), Local LLM deployment, and Computer Vision applications. I have experience developing production-ready AI products for educational institutions and enterprise environments, including AI tutoring platforms, intelligent surveillance systems, attendance automation, and memory-enabled AI assistants.",
  impact: [
    { label: "Production AI Products", value: "3+" },
    { label: "Published Research Papers", value: "2" },
    { label: "Professional AI Roles", value: "3" },
    { label: "AI Technologies & Frameworks", value: "15+" },
  ],
  projects: [
    {
      title: "AI Avatar Tutor & Offline RAG Assistant",
      overview: "An AI-powered educational assistant capable of answering professor and student queries without relying on paid LLM APIs.",
      features: ["Local LLM Deployment", "RAG Pipeline", "Qdrant Vector DB", "Semantic Search", "Offline Operation"],
      technologies: ["Python", "FastAPI", "Qdrant", "Sentence Transformers", "Local LLMs"],
    },
    {
      title: "AI Attendance & Discipline Monitoring",
      overview: "Automates attendance verification and uniform compliance monitoring using computer vision and face recognition.",
      features: ["Face Recognition", "Identity Verification", "Uniform Detection", "Admin Dashboard"],
      technologies: ["Python", "OpenCV", "FaceNet", "YOLO", "PostgreSQL"],
    },
    {
      title: "AI Hostel Monitoring & Discipline System",
      overview: "Surveillance and behavioral monitoring platform designed for hostel administration.",
      features: ["Behavioral Monitoring", "Incident Detection", "Analytics Dashboard"],
      technologies: ["Python", "YOLO", "OpenCV", "PostgreSQL", "AI Analytics"],
    }
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Thunder Energy & Intelligence",
      period: "July 2025 – May 2026",
      responsibilities: [
        "Developed Agentic AI systems and LLM-powered solutions",
        "Implemented memory architectures using Zep",
        "Reduced hallucinations using Opik evaluation frameworks",
        "Built PostgreSQL automation pipelines"
      ]
    },
    {
      role: "Junior AI Engineer",
      company: "Tadabur Tech",
      period: "January 2025 – July 2025",
      responsibilities: [
        "Developed Face Recognition systems",
        "Integrated ESP32-CAM hardware",
        "Optimized edge AI performance"
      ]
    },
    {
      role: "AI Developer Intern",
      company: "Code Informatics",
      period: "July 2024 – January 2025",
      responsibilities: [
        "Developed AI solutions for non-verbal children",
        "Built computer vision applications using YOLO and OpenCV"
      ]
    }
  ],
  skills: {
    agenticAI: ["CrewAI", "MCP", "Zep", "Opik", "LangChain"],
    rag: ["Qdrant", "Weaviate", "Semantic Search", "Embeddings", "Vector Databases"],
    computerVision: ["YOLO", "FaceNet", "OpenCV", "Face Recognition", "Emotion Detection"],
    backend: ["FastAPI", "PostgreSQL", "SQL", "Docker", "SaaS Integration"]
  },
  research: [
    {
      title: "Development of a Generative AI Application for Therapy of Speech-Impaired Patients",
      journal: "International Journal of Innovations in Science & Technology (2025)"
    },
    {
      title: "Impact of Different Feature Engineering Techniques for Better Classification of Diverse Crops with Sentinel-2 Imagery",
      journal: "International Journal of Innovations in Science & Technology (2025)"
    }
  ],
  recognitions: ["Discover Pakistan", "Voice of KP", "Dialogue Pakistan"]
};
