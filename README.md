# DermAssist
This is the team Area10's official repository for sparkX hackathon

# Project Summary
DermAssist is a dual-portal, explainable AI (XAI) decision-support platform bridging public skin cancer triage and clinical lesion tracking across Sri Lanka’s healthcare referral pathway. It tackles two major bottlenecks: citizens delaying checkups out of fear that every suspicious spot requires immediate travel to Apeksha Hospital (Maharagama) rather than a local district dermatology clinic, and regional clinics lacking standardized longitudinal lesion photography.

Powered by a shared, inspectable XAI pipeline (React/TypeScript, FastAPI, PyTorch EfficientNet-B0, Grad-CAM, and ChromaDB), DermAssist serves two user groups:

Public Mobile Triage: Smartphone users capture guided lesion photos, answer 3-5 adaptive ABCDE questions, and receive a Grad-CAM attention heatmap alongside a Deterministic Risk Fusion concern score (strictly isolated from LLM scoring)-explained in plain Sinhala, Tamil, or English via RAG with a District Dermatology Clinic Finder.

Registered Hospital & Clinic Portal: Clinicians pin lesions on a 2D patient body map, upload calibrated dermoscopic/macro lens images, compare baseline vs. follow-up visits side-by-side with synchronized Grad-CAM overlays, and export standardized Oncology Referral PDFs for Apeksha Hospital and provincial cancer units.

Members - 

Leader - SMGM De Silva,\
DGK Sandeepa,\
SMD Deepika

