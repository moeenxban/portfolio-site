export const portfolioData = {
  name: "Syed Ghulam Moeen Ud Din Shah Banoori",
  title: "AI Engineer | Agentic AI Developer | RAG Systems Engineer",
  location: "Peshawar, Pakistan",
  email: "banoorimoeen@gmail.com",
  linkedin: "https://linkedin.com/in/syed-ghulam-moeen-ud-din-banoori",
  github: "#", 
  about: "AI Engineer specializing in Agentic AI systems, Retrieval-Augmented Generation (RAG), Local LLM deployment, and Computer Vision applications. I have experience developing production-ready AI products for educational institutions and enterprise environments, including AI tutoring platforms, intelligent surveillance systems, attendance automation, and memory-enabled AI assistants.",
  impact: [
    { label: "Production AI Products", value: "4+" },
    { label: "Published Research Papers", value: "2" },
    { label: "Professional AI Roles", value: "3" },
    { label: "AI Technologies & Frameworks", value: "20+" },
  ],
  products: [
    {
      title: "AI Avatar Tutor & Offline RAG Assistant (Voice Agent)",
      overview: "An AI-powered educational assistant and Voice Agent capable of answering queries using advanced RAG and voice technologies without relying on paid LLM APIs.",
      features: ["Voice Agent Capabilities", "Text-to-Speech (TTS)", "Speech-to-Text (STT)", "Local LLM Deployment", "RAG Pipeline"],
      technologies: ["Python", "FastAPI", "Qdrant", "Sentence Transformers", "Local LLMs"],
    },
    {
      title: "GUI FaceNet Face Recognition System",
      overview: "Desktop application for real-time face recognition with ESP32-CAM integration. Features efficient batching, SQL tracking, and high accuracy.",
      features: ["Real-time Recognition", "ESP32-CAM Wi-Fi Integration", "Automated Attendance Logs", "SQL Integration"],
      technologies: ["Python", "FaceNet", "OpenCV", "ESP32-CAM", "SQL"],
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
  projects: [
    {
      title: "Agentic AI Memory Management",
      description: "Implemented long-term and short-term memory for AI systems using Zep, including session graphs and user context tracking.",
      tech: ["Zep", "Python", "Agentic AI"],
    },
    {
      title: "Hallucination Mitigation & Evaluation",
      description: "Used Opik to reduce hallucinations in AI responses. Conducted prompt and answer evaluation to enhance reliability.",
      tech: ["Opik", "Prompt Engineering", "LLM Evaluation"],
    },
    {
      title: "LLM Data Preprocessing Pipeline",
      description: "End-to-end pipeline for training LLMs: cleaning, tokenization (BPE), positional encoding, and causal attention implementation.",
      tech: ["Python", "NLP", "Transformers", "Tokenization"],
    },
    {
      title: "Deep Vertical Irrigation System",
      description: "Smart irrigation system utilizing IoT sensors and machine learning for efficient water usage.",
      tech: ["IoT", "ML", "Sensors", "Python"],
    },
    {
      title: "Breast Cancer Classification",
      description: "Achieved 97.3% accuracy in detecting breast cancer using neural networks.",
      tech: ["Deep Learning", "Neural Networks", "Medical AI"],
    },
    {
      title: "Mistral + Weaviate RAG Chatbot",
      description: "Built a chatbot utilizing Mistral LLM integrated with Weaviate vector databases for advanced RAG.",
      tech: ["Mistral LLM", "Weaviate", "RAG"],
    },
    {
      title: "Image Captioning & Emotion Detection",
      description: "Developed AI models for generating descriptive captions and real-time emotion detection from video streams.",
      tech: ["Computer Vision", "YOLO", "OpenCV", "NLP"],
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
      journal: "International Journal of Innovations in Science & Technology (2025)",
      link: "https://journal.50sea.com/index.php/IJIST/article/view/1383"
    },
    {
      title: "Impact of Different Feature Engineering Techniques for Better Classification of Diverse Crops with Sentinel-2 Imagery",
      journal: "International Journal of Innovations in Science & Technology (2025)",
      link: "https://journal.50sea.com/index.php/IJIST/article/view/1414"
    }
  ],
  recognitions: ["Discover Pakistan", "Voice of KP", "Dialogue Pakistan"]
};
