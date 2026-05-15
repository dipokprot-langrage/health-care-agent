# 🏥 AI Health Assistant

An intelligent health assistant that helps users understand symptoms and get trusted medical guidance through conversation. Built with Node.js — zero external dependencies.

> **⚠️ Disclaimer:** This is NOT a replacement for professional medical advice. It helps users understand conditions and decide when to seek care. All information is sourced from verified medical databases.

## What It Does

| Feature | Description |
|---------|-------------|
| 🔍 **Symptom Checker** | Describe symptoms, get possible conditions based on WHO, CDC, and Mayo Clinic data |
| 💊 **Medicine Guide** | Drug info, dosages, side effects from OpenFDA & WHO Essential Medicines |
| 🚑 **First Aid** | Step-by-step emergency guidance for accidents and sudden illness |
| 👨‍⚕️ **Doctor Recommendation** | When to see a doctor and what specialist based on symptoms |
| 📊 **Health Tracking** | Log symptoms, temperature, medication, and recovery progress |
| 🧘 **Mental Health** | Breathing exercises, stress management, grounding, mindfulness |

## How It Works

```
User describes symptoms → AI cross-references medical sources → Presents guidance → Flags red symptoms needing immediate attention
```

## Quick Start

```bash
# Clone the repository
git clone https://github.com/dipokprot-langrage/health-care-agent.git
cd health-care-agent

# Run the assistant (no install needed — zero dependencies!)
node src/index.js
```

**Requirements:** Node.js 18+ (no npm install needed)

## Usage Examples

Once running, just type naturally:

```
🩺 You: I have a headache and fever
🩺 You: ibuprofen dosage
🩺 You: first aid for choking
🩺 You: should I see a doctor for back pain
🩺 You: log symptom headache
🩺 You: log temp 101.2
🩺 You: breathing exercises
🩺 You: help
```

## Commands Reference

### Symptom Checker
Describe symptoms in plain language:
- `I have a headache and fever`
- `my stomach hurts after eating`
- `feeling dizzy and tired`

### Medicine Guide
Search by name, brand, or condition:
- `ibuprofen` / `advil` / `tylenol`
- `what is benadryl used for`
- `acetaminophen dosage`

### First Aid
Get emergency step-by-step guidance:
- `first aid choking` / `CPR` / `burn treatment`
- `bleeding` / `seizure` / `allergic reaction`
- `heat stroke` / `poisoning` / `drowning`

### Doctor Recommendation
Know when and who to see:
- `should I see a doctor for headaches`
- `which doctor for back pain`
- `when to go to hospital`

### Health Tracking
Log and monitor your health:
- `log symptom headache` — Record a symptom
- `log temp 101.2` — Record temperature (°F default, add C for Celsius)
- `took ibuprofen 400mg` — Log medication
- `view log` — See your health history

### Mental Health & Wellness
- `breathing` — Guided breathing exercises (4-7-8, Box, Diaphragmatic)
- `grounding` — 5-4-3-2-1 anxiety technique & body scan
- `stress` — Progressive muscle relaxation, journaling, STOP technique
- `sleep` — Evidence-based sleep hygiene tips
- `crisis` — 24/7 crisis helplines and resources

## Project Structure

```
health-care-agent/
├── src/
│   ├── index.js              # CLI entry point
│   ├── agent.js              # Core AI agent (intent detection & routing)
│   ├── config.js             # App configuration
│   ├── data/
│   │   ├── symptoms.js       # Symptom database (WHO/CDC/Mayo Clinic)
│   │   ├── medicines.js      # Medicine database (OpenFDA/WHO)
│   │   ├── firstAid.js       # First aid guides (Red Cross/WHO)
│   │   └── mentalHealth.js   # Mental health resources (NIMH/APA)
│   ├── modules/
│   │   ├── symptomChecker.js     # Symptom analysis engine
│   │   ├── medicineGuide.js      # Drug information lookup
│   │   ├── firstAidModule.js     # Emergency guidance
│   │   ├── doctorRecommendation.js # Specialist recommendations
│   │   ├── healthTracker.js      # Health logging system
│   │   └── mentalHealthModule.js # Wellness features
│   └── utils/
│       └── display.js        # Terminal UI utilities
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Data Sources

All medical information is cross-referenced from verified sources:

- **WHO** — World Health Organization ICD-11 Classification
- **CDC** — Centers for Disease Control and Prevention Symptom Guides
- **Mayo Clinic** — Symptom Checker & Drug Reference
- **OpenFDA** — U.S. FDA Drug Database
- **American Red Cross** — First Aid Guidelines
- **NIMH** — National Institute of Mental Health
- **APA** — American Psychological Association

## Key Safety Features

- **🚨 Red Flag Detection** — Automatically identifies dangerous symptoms requiring emergency care
- **Emergency Banners** — Clear visual alerts for life-threatening conditions
- **Disclaimers** — Every response includes a reminder to consult healthcare professionals
- **Crisis Resources** — 24/7 helpline numbers for mental health emergencies

## Built For

- People with mild symptoms unsure what to do
- Elderly needing health guidance at home
- Remote areas with limited doctor access
- Anyone wanting to understand their symptoms before a doctor visit

## Key Design Principles

1. **Safety First** — Always flags emergencies, never discourages seeking professional care
2. **Evidence-Based** — All information from verified medical databases
3. **Zero Dependencies** — Runs anywhere with Node.js, no npm install needed
4. **Privacy** — Health logs stored locally only, never transmitted
5. **Accessible** — Simple conversational interface, no medical jargon

## License

MIT

---

*Remember: When in doubt, always consult a healthcare professional. This tool is designed to inform, not diagnose.*
