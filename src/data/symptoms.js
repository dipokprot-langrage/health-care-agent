/**
 * Symptom database cross-referenced from WHO, CDC, and Mayo Clinic
 * Source: WHO ICD-11, CDC Symptom Guide, Mayo Clinic Symptom Checker
 */

export const symptomDatabase = {
  headache: {
    name: 'Headache',
    possibleConditions: [
      { condition: 'Tension Headache', likelihood: 'common', severity: 'mild' },
      { condition: 'Migraine', likelihood: 'common', severity: 'moderate' },
      { condition: 'Dehydration', likelihood: 'common', severity: 'mild' },
      { condition: 'Sinusitis', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Hypertension', likelihood: 'less common', severity: 'serious' },
      { condition: 'Meningitis', likelihood: 'rare', severity: 'critical' },
    ],
    redFlags: ['sudden severe headache (thunderclap)', 'headache with fever and stiff neck', 'headache after head injury', 'headache with vision loss', 'worst headache of your life'],
    homeRemedies: ['Rest in a quiet, dark room', 'Apply cold or warm compress', 'Stay hydrated', 'Over-the-counter pain relievers (as directed)', 'Gentle neck stretches'],
    seeDoctor: 'If headaches are frequent (>15 days/month), progressively worsening, or accompanied by neurological symptoms.',
  },

  fever: {
    name: 'Fever',
    possibleConditions: [
      { condition: 'Common Cold/Flu', likelihood: 'common', severity: 'mild' },
      { condition: 'COVID-19', likelihood: 'common', severity: 'moderate' },
      { condition: 'Bacterial Infection', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Urinary Tract Infection', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Pneumonia', likelihood: 'less common', severity: 'serious' },
      { condition: 'Sepsis', likelihood: 'rare', severity: 'critical' },
    ],
    redFlags: ['Temperature above 103°F (39.4°C) in adults', 'Fever lasting more than 3 days', 'Fever with rash', 'Fever with severe headache and stiff neck', 'Fever with difficulty breathing', 'Fever in infants under 3 months'],
    homeRemedies: ['Rest and stay hydrated', 'Take acetaminophen or ibuprofen as directed', 'Light clothing and cool compresses', 'Monitor temperature regularly', 'Eat light, nutritious foods'],
    seeDoctor: 'Adults: fever above 103°F or lasting >3 days. Children: any fever in infants <3 months, or >102°F in older children.',
  },

  cough: {
    name: 'Cough',
    possibleConditions: [
      { condition: 'Common Cold', likelihood: 'common', severity: 'mild' },
      { condition: 'Allergies', likelihood: 'common', severity: 'mild' },
      { condition: 'Bronchitis', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Asthma', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Pneumonia', likelihood: 'less common', severity: 'serious' },
      { condition: 'COPD', likelihood: 'less common', severity: 'serious' },
      { condition: 'Lung Cancer', likelihood: 'rare', severity: 'critical' },
    ],
    redFlags: ['Coughing up blood', 'Persistent cough > 3 weeks', 'Cough with high fever', 'Severe shortness of breath', 'Chest pain with coughing', 'Wheezing with difficulty breathing'],
    homeRemedies: ['Honey and warm water/tea', 'Stay hydrated', 'Use a humidifier', 'Elevate head while sleeping', 'Avoid irritants (smoke, dust)', 'Throat lozenges'],
    seeDoctor: 'If cough persists more than 3 weeks, produces blood or discolored mucus, or causes difficulty breathing.',
  },

  'chest pain': {
    name: 'Chest Pain',
    possibleConditions: [
      { condition: 'Muscle Strain', likelihood: 'common', severity: 'mild' },
      { condition: 'Acid Reflux (GERD)', likelihood: 'common', severity: 'mild' },
      { condition: 'Anxiety/Panic Attack', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Costochondritis', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Angina', likelihood: 'less common', severity: 'serious' },
      { condition: 'Heart Attack', likelihood: 'less common', severity: 'critical' },
      { condition: 'Pulmonary Embolism', likelihood: 'rare', severity: 'critical' },
    ],
    redFlags: ['Crushing/squeezing chest pain', 'Pain spreading to arm, jaw, or back', 'Chest pain with shortness of breath', 'Chest pain with sweating and nausea', 'Sudden sharp chest pain with difficulty breathing', 'Any chest pain lasting > 5 minutes'],
    homeRemedies: ['If GERD-related: antacids, avoid trigger foods', 'If muscle strain: rest, gentle stretching, ice/heat', 'If anxiety: deep breathing exercises'],
    seeDoctor: 'IMMEDIATELY seek emergency care for any unexplained chest pain, especially with shortness of breath, sweating, or radiation to arm/jaw.',
  },

  'stomach pain': {
    name: 'Stomach/Abdominal Pain',
    possibleConditions: [
      { condition: 'Indigestion', likelihood: 'common', severity: 'mild' },
      { condition: 'Gas/Bloating', likelihood: 'common', severity: 'mild' },
      { condition: 'Food Poisoning', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Gastritis', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Irritable Bowel Syndrome', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Appendicitis', likelihood: 'less common', severity: 'serious' },
      { condition: 'Gallstones', likelihood: 'less common', severity: 'serious' },
    ],
    redFlags: ['Severe pain in lower right abdomen', 'Abdomen is rigid/hard to touch', 'Blood in stool or vomit', 'High fever with abdominal pain', 'Pain after abdominal injury', 'Inability to pass stool with vomiting'],
    homeRemedies: ['Small, bland meals (BRAT diet)', 'Peppermint or ginger tea', 'Warm compress on abdomen', 'Avoid spicy/fatty foods', 'Stay hydrated', 'Rest and avoid strenuous activity'],
    seeDoctor: 'If pain is severe, localized, persistent (>24-48 hours), or accompanied by fever, vomiting blood, or significant weight loss.',
  },

  fatigue: {
    name: 'Fatigue/Tiredness',
    possibleConditions: [
      { condition: 'Poor Sleep/Insomnia', likelihood: 'common', severity: 'mild' },
      { condition: 'Stress/Burnout', likelihood: 'common', severity: 'mild' },
      { condition: 'Iron Deficiency Anemia', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Thyroid Disorder', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Depression', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Diabetes', likelihood: 'less common', severity: 'serious' },
      { condition: 'Chronic Fatigue Syndrome', likelihood: 'less common', severity: 'moderate' },
    ],
    redFlags: ['Fatigue with unexplained weight loss', 'Fatigue with blood in stool/urine', 'Extreme fatigue with chest pain', 'Fatigue with thoughts of self-harm', 'Fatigue lasting > 6 months with no improvement'],
    homeRemedies: ['Regular sleep schedule (7-9 hours)', 'Regular physical exercise', 'Balanced diet rich in iron and B vitamins', 'Reduce caffeine and alcohol', 'Stress management techniques', 'Stay hydrated'],
    seeDoctor: 'If fatigue persists more than 2 weeks despite adequate rest, or is accompanied by other concerning symptoms.',
  },

  'sore throat': {
    name: 'Sore Throat',
    possibleConditions: [
      { condition: 'Viral Pharyngitis (Cold)', likelihood: 'common', severity: 'mild' },
      { condition: 'Strep Throat', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Allergies/Post-nasal Drip', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Tonsillitis', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Mononucleosis', likelihood: 'less common', severity: 'moderate' },
      { condition: 'Peritonsillar Abscess', likelihood: 'rare', severity: 'serious' },
    ],
    redFlags: ['Difficulty breathing or swallowing', 'Inability to open mouth fully', 'Severe swelling on one side', 'Drooling (unable to swallow)', 'Sore throat with rash', 'High fever (>101°F) with throat pain'],
    homeRemedies: ['Warm salt water gargle', 'Honey and warm tea', 'Throat lozenges/hard candy', 'Stay hydrated', 'Cool mist humidifier', 'Rest your voice'],
    seeDoctor: 'If sore throat lasts more than a week, is accompanied by high fever, rash, or difficulty swallowing/breathing.',
  },

  'back pain': {
    name: 'Back Pain',
    possibleConditions: [
      { condition: 'Muscle Strain', likelihood: 'common', severity: 'mild' },
      { condition: 'Poor Posture', likelihood: 'common', severity: 'mild' },
      { condition: 'Herniated Disc', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Sciatica', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Spinal Stenosis', likelihood: 'less common', severity: 'serious' },
      { condition: 'Kidney Stones/Infection', likelihood: 'less common', severity: 'serious' },
    ],
    redFlags: ['Back pain with loss of bladder/bowel control', 'Numbness in groin area', 'Pain after a fall or injury', 'Back pain with fever', 'Progressive leg weakness', 'Severe pain that doesn\'t improve with rest'],
    homeRemedies: ['Gentle stretching and movement', 'Ice for first 48 hours, then heat', 'Over-the-counter pain relievers', 'Maintain good posture', 'Sleep with pillow between knees', 'Avoid prolonged sitting'],
    seeDoctor: 'If pain radiates down legs, causes numbness/weakness, persists > 6 weeks, or follows an injury.',
  },

  dizziness: {
    name: 'Dizziness/Lightheadedness',
    possibleConditions: [
      { condition: 'Dehydration', likelihood: 'common', severity: 'mild' },
      { condition: 'Low Blood Sugar', likelihood: 'common', severity: 'mild' },
      { condition: 'Inner Ear Issue (BPPV)', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Low Blood Pressure', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Anemia', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Stroke', likelihood: 'rare', severity: 'critical' },
    ],
    redFlags: ['Dizziness with sudden severe headache', 'Dizziness with facial drooping', 'Dizziness with arm weakness', 'Dizziness with slurred speech', 'Dizziness with chest pain', 'Dizziness after head injury'],
    homeRemedies: ['Sit or lie down immediately', 'Drink water and eat something', 'Move slowly when changing positions', 'Avoid sudden head movements', 'Reduce caffeine and alcohol', 'Ensure adequate sleep'],
    seeDoctor: 'Immediately if accompanied by FAST symptoms (Face drooping, Arm weakness, Speech difficulty, Time to call 911). Otherwise, if recurring or persistent.',
  },

  'shortness of breath': {
    name: 'Shortness of Breath',
    possibleConditions: [
      { condition: 'Anxiety/Panic Attack', likelihood: 'common', severity: 'mild' },
      { condition: 'Physical Deconditioning', likelihood: 'common', severity: 'mild' },
      { condition: 'Asthma', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'COPD', likelihood: 'moderate', severity: 'serious' },
      { condition: 'Heart Failure', likelihood: 'less common', severity: 'serious' },
      { condition: 'Pulmonary Embolism', likelihood: 'rare', severity: 'critical' },
    ],
    redFlags: ['Sudden severe shortness of breath', 'Shortness of breath with chest pain', 'Blue lips or fingertips', 'Cannot speak in full sentences', 'Shortness of breath lying flat', 'Rapid onset with leg swelling'],
    homeRemedies: ['Pursed-lip breathing technique', 'Sit upright or lean slightly forward', 'Use a fan directed at face', 'Practice diaphragmatic breathing', 'Avoid triggers (smoke, allergens)'],
    seeDoctor: 'SEEK IMMEDIATE CARE if sudden onset, at rest, or accompanied by chest pain. See doctor if new, progressive, or affecting daily activities.',
  },

  rash: {
    name: 'Skin Rash',
    possibleConditions: [
      { condition: 'Contact Dermatitis', likelihood: 'common', severity: 'mild' },
      { condition: 'Eczema', likelihood: 'common', severity: 'mild' },
      { condition: 'Allergic Reaction', likelihood: 'moderate', severity: 'moderate' },
      { condition: 'Fungal Infection', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Psoriasis', likelihood: 'less common', severity: 'moderate' },
      { condition: 'Shingles', likelihood: 'less common', severity: 'moderate' },
    ],
    redFlags: ['Rash with difficulty breathing', 'Rapidly spreading purple/red rash', 'Rash with high fever', 'Blisters around eyes or genitals', 'Rash covering entire body suddenly', 'Rash with joint swelling and fever'],
    homeRemedies: ['Cool compress', 'Calamine lotion or hydrocortisone cream', 'Oatmeal bath', 'Avoid scratching', 'Wear loose clothing', 'Identify and avoid triggers'],
    seeDoctor: 'If rash is spreading rapidly, painful, blistering, accompanied by fever, or doesn\'t improve in 1-2 weeks.',
  },

  'joint pain': {
    name: 'Joint Pain',
    possibleConditions: [
      { condition: 'Overuse/Strain', likelihood: 'common', severity: 'mild' },
      { condition: 'Osteoarthritis', likelihood: 'common', severity: 'moderate' },
      { condition: 'Tendinitis', likelihood: 'moderate', severity: 'mild' },
      { condition: 'Rheumatoid Arthritis', likelihood: 'less common', severity: 'serious' },
      { condition: 'Gout', likelihood: 'less common', severity: 'moderate' },
      { condition: 'Lupus', likelihood: 'rare', severity: 'serious' },
    ],
    redFlags: ['Joint is hot, red, and severely swollen', 'Joint pain with high fever', 'Inability to move the joint', 'Joint deformity after injury', 'Multiple joints swelling suddenly'],
    homeRemedies: ['Rest the affected joint', 'Ice for 15-20 minutes several times daily', 'Compression wrap', 'Elevation above heart level', 'Gentle range-of-motion exercises', 'Over-the-counter anti-inflammatories'],
    seeDoctor: 'If joint pain is severe, accompanied by significant swelling/redness, follows an injury, or persists more than 3 days.',
  },
};

// Common symptom keywords mapping to database entries
export const symptomKeywords = {
  'head hurts': 'headache',
  'head pain': 'headache',
  'migraine': 'headache',
  'temperature': 'fever',
  'hot': 'fever',
  'chills': 'fever',
  'coughing': 'cough',
  'chest': 'chest pain',
  'heart': 'chest pain',
  'stomach': 'stomach pain',
  'belly': 'stomach pain',
  'abdomen': 'stomach pain',
  'nausea': 'stomach pain',
  'tired': 'fatigue',
  'exhausted': 'fatigue',
  'no energy': 'fatigue',
  'sleepy': 'fatigue',
  'throat': 'sore throat',
  'swallowing': 'sore throat',
  'back': 'back pain',
  'spine': 'back pain',
  'dizzy': 'dizziness',
  'lightheaded': 'dizziness',
  'vertigo': 'dizziness',
  'faint': 'dizziness',
  'breathing': 'shortness of breath',
  'breathless': 'shortness of breath',
  'cant breathe': 'shortness of breath',
  'skin': 'rash',
  'itchy': 'rash',
  'hives': 'rash',
  'joint': 'joint pain',
  'knee': 'joint pain',
  'elbow': 'joint pain',
  'wrist': 'joint pain',
  'ankle': 'joint pain',
};
