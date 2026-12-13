export const profile = {
  name: 'Muhamad Irfan Ahmad Suhkri',
  title: 'Embedded AI Engineer',
  location: 'Selangor, Malaysia',
  email: 'irfanshukriofficial@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhamad-irfan-a-184755229',
  summary:
    'Bridging firmware, computer vision, and cloud MLOps. Hands-on with ESP32 and Raspberry Pi 5, Hailo-8 edge inference, YOLO-based computer vision, and AWS (EC2, Lambda, MLflow).',
  about:
    'I am looking for a role spanning embedded firmware, applied ML, and cloud infrastructure, where I can ship reliable edge-inference systems and scalable pipelines end to end.',
};

export const experience = [
  {
    role: 'AI Developer',
    org: 'RoboMy Sdn Bhd',
    dates: '13 Jan 2026 – Present',
    bullets: [
      'Automated an 8-stage Hailo model conversion pipeline (INT8 calibration, HEF compilation, evaluation) as a Claude Code agent with a shell launcher and configurable settings.',
      'Deployed MLflow and a PyTorch-to-Hailo conversion server on AWS EC2, then migrated both to serverless Lambda/EventBridge to cut infrastructure costs.',
      'Built the initial edge-inference pipeline (YOLOv11n on Raspberry Pi 5 with Hailo-8) for real-time road defect detection on vehicles.',
      'Built a web UI to remotely stop programs and shut down edge devices; recovered a failed NAS and repurposed it as backup storage.',
      'Managed manual dataset versioning across 4 defect classes; coordinated a 5-person data-filtering shift schedule.',
    ],
    tech: ['Google Colab', 'Python', 'Raspberry Pi 5', 'Hailo-8', 'Linux', 'AWS (EC2, Lambda, EventBridge, S3)', 'MLflow', 'CVAT', 'Claude Code', 'Tailscale', 'Git'],
  },
  {
    role: 'On-Job Training',
    org: 'RoboMy Sdn Bhd',
    dates: 'Oct 2025 – 7 Jan 2026',
    bullets: [
      'Data management and annotation; AI model management and improvement on a road monitoring project.',
      'Built an automatic office door-locking system using face detection.',
      'Assisted the team with hardware issues across projects.',
    ],
    tech: ['Google Colab', 'Python', 'Raspberry Pi 5', 'Linux', 'Electronics', 'Git'],
  },
  {
    role: 'Intern',
    org: 'OPM Sdn Bhd',
    dates: 'Aug 2024 – Oct 2024',
    bullets: [
      'Built a Google Apps Script and Maps API route-planning tool with one-click geocoding and map output, standardizing pre-survey preparation.',
      'Prototyped an ESP32-based voltage-monitoring system with real-time logging and alerting to Sheets.',
      'Implemented data-validation rules for survey logs; wrote handover documentation and trained technicians.',
    ],
    tech: ['Google Apps Script', 'Google Maps/Geocoding API', 'Google Sheets', 'ESP32', 'Voltage divider / ADC'],
  },
  {
    role: 'Research Assistance (Intern)',
    org: 'VITAL RND',
    dates: 'Aug 2021 – Oct 2021',
    bullets: [
      'Created OMNeT++/INET scenarios and automated multi-parameter sweeps to scale simulation coverage.',
      'Built a repeatable analysis workflow that standardized performance plots and summaries for the research team.',
      'Validated simulation outputs against published baselines and improved scenario stability with configuration tweaks.',
    ],
    tech: ['OMNeT++', 'INET'],
  },
];

export const projects = [
  {
    slug: 'ppe-detection',
    title: 'PPE Detection System for F&B',
    summary: 'Custom YOLOv5 model that verifies PPE compliance and sends detections to Firebase and an ESP32 for instant flags.',
    meta: 'Solo · 3 weeks',
    tech: ['YOLOv5', 'Python', 'Firebase', 'ESP32'],
    details: [
      'Trained a custom YOLOv5 model to verify PPE compliance.',
      'Piped detections to Firebase and an ESP32 so non-compliance is flagged immediately.',
    ],
    note: '',
  },
  {
    slug: 'rag-chatbot',
    title: 'Insurance Exam RAG Chatbot',
    summary: 'Local retrieval-augmented chatbot over 34 chapters of insurance exam notes, with bilingual Malay/English answers.',
    meta: 'Solo · 1 week',
    tech: ['Python', 'DeepSeek API', 'ChromaDB'],
    details: [
      'Built a local RAG chatbot that queries the DeepSeek API over 34 chapters of insurance exam notes.',
      'Added a screen-scan overlay for in-context Q&A.',
      'Grounded retrieval with multilingual embeddings; answers in Malay or English.',
    ],
    note: '',
  },
  {
    slug: 'edge-cv-pipeline',
    title: 'Edge-CV Road Defect Pipeline',
    summary: 'Edge inference with YOLOv11n on Raspberry Pi 5 and Hailo-8, plus an automated model-conversion workflow.',
    meta: 'Work project · RoboMy Sdn Bhd',
    tech: ['YOLOv11n', 'Raspberry Pi 5', 'Hailo-8', 'ONNX → HEF', 'AWS', 'MLflow'],
    details: [
      'Built the initial edge-inference pipeline running YOLOv11n on Raspberry Pi 5 with a Hailo-8 accelerator for real-time road defect detection.',
      'Automated an 8-stage model conversion pipeline (INT8 calibration, HEF compilation, evaluation).',
      'Hosted MLflow and the conversion server on AWS, later migrated to serverless Lambda/EventBridge to cut infrastructure costs.',
    ],
    note: 'This is a general description only. Client details, data and screenshots are not published.',
  },
  {
    slug: 'team-projects',
    title: 'Team Projects: Drone Tracking and Face-Recognition Attendance',
    summary: 'Two hardware and computer-vision team projects: an object-following DJI drone and a Raspberry Pi attendance system.',
    meta: 'Team projects',
    tech: ['OpenCV', 'DJI SDK', 'Raspberry Pi', 'Apps Script'],
    details: [
      'Object-Following DJI Drone (team of 4, 2 weeks): implemented real-time target tracking in OpenCV to command DJI follow behaviour and shipped a flight-ready prototype.',
      'Face-Recognition Class Attendance (team of 2, 3 weeks): deployed on-device face recognition on a Raspberry Pi and logged attendance to Google Sheets in real time, replacing manual roll-call.',
    ],
    note: '',
  },
];

export const skills = [
  { group: 'Embedded / IoT', items: 'ESP32; Raspberry Pi 5; Hailo-8 edge accelerator; GPIO, I²C, SPI, UART; ADC/DAC; basic PCB/electronics; power/voltage monitoring; serial debug; NAS/SMB storage administration' },
  { group: 'CV / ML', items: 'OpenCV; YOLOv5/v11/v26; PyTorch-to-Hailo model conversion (ONNX → HEF, INT8 calibration); CVAT annotation & auto-annotation (Nuclio); dataset versioning; edge inference (Raspberry Pi + Hailo-8); model evaluation' },
  { group: 'Programming', items: 'Python; C/C++; JavaScript (basic); Bash (basic); Tkinter/customtkinter (desktop GUI)' },
  { group: 'Cloud / Automation', items: 'AWS (EC2, Lambda, EventBridge, S3); MLflow (tracking & model registry); Tailscale networking; Firebase; Google Apps Script; Sheets/Maps APIs; REST/JSON; webhooks; DeepSeek/LLM APIs; RAG pipelines; ChromaDB; multilingual embeddings (e5)' },
  { group: 'Tools', items: 'Claude Code (custom skills & agents); MATLAB; ModelSim; LTspice; AutoCAD; Git/GitHub; Colab/Jupyter; VS Code; Fritzing' },
  { group: 'Project & Ops', items: 'Planning/execution; budget & vendors; SOPs; RACI delegation; team shift scheduling & coordination; comms ops; documentation' },
  { group: 'Languages', items: 'Malay (native); English (CEFR B2); Japanese (CEFR A1)' },
];

export const certifications = ['AWS Cloud Practitioner Essentials (AWS Skill Builder), in progress'];

export const education = [
  { title: 'B.Eng (Hons.) Electrical and Electronic Engineering', org: 'Universiti Teknologi MARA (UiTM)', dates: 'Mar 2022 – Feb 2025', note: 'GPA 3.33 (latest). Final-year project: regression pipeline exploring how EC/TDS correlate with water quality index (WQI), MATLAB and Python.' },
  { title: 'Diploma in Electrical Engineering (Electronics)', org: 'Universiti Teknologi MARA (UiTM)', dates: 'Jul 2019 – Jan 2022', note: 'CGPA 3.51' },
  { title: 'NSEP – Embedded Systems Development for IoT Programme', org: 'Advance Semiconductor Academy of Malaysia (ASEM)', dates: 'Sep 2025 – 7 Jan 2026', note: '' },
];

export const leadership = [
  { role: 'Vice President I', org: 'Electrical Engineering Student Society (EESS)', dates: '2024 – 2025', bullets: ['Delivered a yearly programme of member events and workshops with external speakers.', 'Systematized communications and RSVP tracking; managed event budgets and vendors.', 'Piloted a peer-learning series that improved internship readiness and faculty–industry linkage.'] },
  { role: 'Secretary', org: 'Electrical Engineering Student Society (EESS)', dates: '2023 – 2024', bullets: ['Created repeatable templates for minutes and action tracking.', 'Ran event logistics end to end and reported outcomes to the committee.'] },
  { role: 'President (Yang Di-Pertua)', org: 'Persatuan Seni Silat Cekak Malaysia (PSSCM UiTMCPP)', dates: '2023 – 2024', bullets: ['Led a campus martial-arts society focused on growth, safety, and consistent training delivery.', 'Structured an exco workflow and implemented safety SOPs.', 'Secured community and industry support to fund activities and equipment.'] },
];
