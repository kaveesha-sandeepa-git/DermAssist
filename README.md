# DermAssist
This is the team Area10's official repository for sparkX hackathon

# Project Summary
DermAssist is a dual-portal, explainable AI (XAI) decision-support platform designed to bridge early public skin cancer screening and clinical lesion management across Sri Lanka’s healthcare referral pathway.   In Sri Lanka, outdoor workers and everyday citizens frequently delay checking suspicious skin lesions until malignancies reach advanced stages—often due to travel costs, fear, and the widespread misconception that any suspected lesion requires travelling immediately to Apeksha Hospital (National Cancer Institute, Maharagama) rather than visiting a local district dermatology clinic. Simultaneously, regional skin clinics rely on paper records without standardized baseline lesion photography, making longitudinal change tracking and tertiary oncology handoffs fragmented.   

DermAssist addresses both bottlenecks through two integrated portals powered by a shared, inspectable XAI pipeline:   
Portal A - Public Mobile Triage (Smartphone Users): Everyday users capture a lesion photo using a guided viewfinder with automated blur and brightness checks. A domain-aligned EfficientNet-B0 model (trained on PAD-UFES-20 smartphone images) evaluates visual patterns, Grad-CAM generates a visual attention heatmap, and a constrained Adaptive Question Agent asks 3–5 clinical ABCDE follow-up questions. A Deterministic Risk Fusion Engine (strictly isolated from free-form LLM scoring) calculates a Low, Moderate, or High concern level, translated into plain Sinhala, Tamil, or English by a RAG Evidence Agent alongside a District Dermatology Clinic Finder that guides users to local care before tertiary escalation.  
Portal B - Registered Hospital & Clinic Portal (Dermatoscopes & Clinical Cameras): Registered clinicians pin lesions on an interactive 2D patient body map, upload high-resolution dermoscopic or macro lens photos (routed to an ISIC-trained model), calibrate lesion diameter in millimeters, compare baseline vs. follow-up visits side-by-side with synchronized Grad-CAM overlays, and export a standardized Oncology Referral PDF for Apeksha Hospital or provincial cancer units.   Built with React/TypeScript, FastAPI, PyTorch, Grad-CAM, and ChromaDB, DermAssist operates strictly as a transparent screening and clinical documentation aid—democratizing early skin checks, reducing unnecessary travel burdens, and equipping Sri Lankan clinicians with structured visual evidence.

# Team Information
Leader - SMGM de Silva

Members - DGK Sandeepa,
          SMD Deepika

