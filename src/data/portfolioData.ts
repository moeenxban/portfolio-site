export const portfolioData = {
  name: "Syed Ghulam Moeen Ud Din Shah Banoori",
  title: "Voice Agent Engineer | Conversational AI & RAG Specialist",
  location: "Peshawar, Pakistan",
  email: "banoorimoeen@gmail.com",
  linkedin: "https://linkedin.com/in/syed-ghulam-moeen-ud-din-banoori",
  github: "#", 
  about: "AI Engineer specializing in Conversational AI, Voice Agents, Agentic AI, and Retrieval-Augmented Generation (RAG) systems. Experienced in designing and deploying end-to-end AI voice assistants using Whisper (STT), Edge TTS, Google TTS, ElevenLabs, voice cloning, and memory-enabled architectures. Published researcher in AI-driven speech therapy with a proven track record of taking conversational AI solutions from research to production-ready deployments.",
  impact: [
    { label: "Voice AI & Products", value: "5+" },
    { label: "Speech Therapy Papers", value: "2" },
    { label: "AI Engineering Roles", value: "3" },
    { label: "Voice AI & LLM Frameworks", value: "20+" },
  ],
  products: [
    {
      title: "AI Avatar Tutor & Conversational Voice Agent (2026 Product)",
      overview: "Developed a real-time conversational AI avatar capable of natural voice interactions using Speech-to-Text (STT), LLMs, and Text-to-Speech (TTS). Optimized a complete pipeline including audio capture, Whisper transcription, contextual retrieval reasoning via an offline Qdrant RAG pipeline, and low-latency Edge TTS speech synthesis.",
      features: ["Real-time Voice Interaction", "OpenAI Whisper Speech Recognition", "Edge TTS Low-Latency Synthesis", "Offline Qdrant RAG Pipeline", "Conversational Flow Latency Optimization"],
      technologies: ["Python", "FastAPI", "Whisper STT", "Edge TTS", "Qdrant", "Local LLMs"],
    },
    {
      title: "AI-Assisted Communication for Non-Verbal Autistic Children",
      overview: "An AI-powered communication platform designed to help non-verbal autistic children express emotions and needs through voice-enabled interactions, Whisper STT interpretation, adaptive dialogues, and ElevenLabs voice cloning to replicate a parent's voice for positive reinforcement.",
      features: ["ElevenLabs Voice Cloning", "Whisper STT Verbal Attempt Processing", "Google & ElevenLabs TTS", "Adaptive Dialogue Workflows", "Real-time Emotion Detection"],
      technologies: ["Python", "ElevenLabs", "Whisper", "OpenCV", "Deep Learning"],
    },
    {
      title: "GUI FaceNet Face Recognition System (Product)",
      overview: "A complete desktop application using FaceNet for real-time face recognition and attendance tracking. Integrated ESP32-CAM to stream frames over Wi-Fi, using efficient face embedding batching and daily auto-reset SQL attendance logs.",
      features: ["Desktop Training & Recognition GUI", "ESP32-CAM Wi-Fi Integration", "Efficient Embedding Batch Storage", "SQL Attendance Integration"],
      technologies: ["Python", "FaceNet", "OpenCV", "Haar Cascade", "SQL"],
    },
    {
      title: "AI Attendance & Discipline Monitoring System",
      overview: "Deployed institutional-scale monitoring system at Fauji Foundation School for automated attendance management via face recognition and uniform discipline monitoring using high-precision processing pipelines.",
      features: ["Institutional Deployed Pipeline", "Face Recognition Attendance", "Uniform Discipline Analysis"],
      technologies: ["Python", "OpenCV", "YOLO", "PostgreSQL"],
    }
  ],
  projects: [
    {
      title: "Agentic AI Memory Management",
      description: "Implemented long-term and short-term memory architectures for AI systems using Zep, including session graphs, user context tracking, and telemetry monitoring.",
      tech: ["Zep", "Python", "Agentic AI", "Session Graphs"],
    },
    {
      title: "Chat-Bot Hallucination Mitigation & Evaluation",
      description: "Utilized Opik frameworks to systematically reduce hallucinations and conduct prompt/answer evaluations across varied ratios to maximize response reliability.",
      tech: ["Opik Framework", "LLM Evaluation", "Prompt Optimization"],
    },
    {
      title: "LLM Data Preprocessing Pipeline",
      description: "Built an end-to-end data pipeline for training LLMs including cleaning, tokenization (Word, Character, BPE), vocabulary generation, and positional sequence modeling.",
      tech: ["Python", "NLP Preprocessing", "Tokenization (BPE)", "Causal Attention"],
    },
    {
      title: "AI Hostel Monitoring & Discipline System",
      overview: "Surveillance and behavioral monitoring platform designed for Edwardes College Peshawar hostel administration.",
      description: "AI-assisted surveillance, hostelite discipline tracking, incident reporting, and intelligent analytics dashboard for administrative oversight.",
      tech: ["Python", "YOLO", "OpenCV", "PostgreSQL"],
    },
    {
      title: "Mistral + Weaviate RAG Chatbot",
      description: "Built a robust conversational chatbot utilizing Mistral LLM integrated with Weaviate vector databases for retrieval-augmented generation.",
      tech: ["Mistral LLM", "Weaviate", "Vector DB", "RAG"],
    },
    {
      title: "Deep Vertical Irrigation System Using IoT & ML",
      description: "Precision smart vertical irrigation system utilizing IoT sensors and machine learning algorithms to deliver optimal water levels based on moisture and crop types.",
      tech: ["IoT Sensors", "Machine Learning", "Predictive Modeling"],
    }
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Thunder Energy & Intelligence",
      period: "July 2025 – May 2026",
      responsibilities: [
        "Built AI voice agents integrating Speech-to-Text, Text-to-Speech technologies, and LLMs for real-time interactions",
        "Implemented custom voice cloning solutions using ElevenLabs for personalized voice experiences",
        "Developed Agentic AI systems, MCP-based agents, and automated workflows",
        "Designed and implemented memory-enabled AI architectures using Zep for multi-session experiences",
        "Reduced hallucinations and optimized answer reliability using Opik evaluation frameworks",
        "Automated business reporting and data retrieval pipelines using PostgreSQL"
      ]
    },
    {
      role: "Junior AI Engineer",
      company: "Tadabur Tech",
      period: "January 2025 – July 2025",
      responsibilities: [
        "Developed face recognition models using Haar Cascade and LBPH algorithms",
        "Integrated edge models with ESP32-CAM hardware for real-time processing and authentication",
        "Optimized deep learning performance for efficient edge computing in IoT applications"
      ]
    },
    {
      role: "AI Developer Intern",
      company: "Code Informatics",
      period: "July 2024 – January 2025",
      responsibilities: [
        "Conceptualized and contributed to an AI-driven voice/communication solution for non-verbal children",
        "Engineered and optimized computer vision models using OpenCV and YOLO for high-precision tracking"
      ]
    }
  ],
  skills: {
    voiceAI: ["Whisper (STT)", "Edge TTS", "Google TTS", "ElevenLabs", "Voice Cloning", "Real-Time Voice Interaction", "Speech/Audio Processing"],
    agenticAI: ["CrewAI", "MCP (Model Context Protocol)", "Zep Memory", "Opik Evaluation", "LangChain", "Prompt Engineering", "Agent Orchestration"],
    rag: ["Qdrant", "Weaviate", "Vector Databases", "Semantic Search", "Embeddings", "Contextual Retrieval"],
    deepLearningCV: ["Transformers", "CNNs", "YOLO", "FaceNet", "OpenCV", "Face Recognition", "Emotion Detection"],
    backendInfrastructure: ["FastAPI", "PostgreSQL", "SQL", "Docker", "SaaS/PaaS Integration", "API Integration", "Data Pipelines"]
  },
  research: [
    {
      title: "Development of a Generative AI Application for Therapy of Speech-Impaired Patients",
      journal: "Published Research - International Journal of Innovations in Science & Technology (2025). Implemented Whisper STT transcription and Google TTS for real-time pronunciation guidance and interactive conversational speech training.",
      link: "https://journal.50sea.com/index.php/IJIST/article/view/1383"
    },
    {
      title: "Impact of Different Feature Engineering Techniques for Better Classification of Diverse Crops with Sentinel-2 Imagery",
      journal: "Published Research - International Journal of Innovations in Science & Technology (2025). Conducted crop classification analytics using remote sensing, feature engineering, Random Forest, and Gradient Boosting models.",
      link: "https://journal.50sea.com/index.php/IJIST/article/view/1414"
    }
  ],
  recognitions: ["Discover Pakistan", "Voice of KP", "Dialogue Pakistan"]
};
