/**
 * Medicine database - Common medications with info from OpenFDA / WHO Essential Medicines List
 * Sources: OpenFDA, WHO Model List of Essential Medicines, Mayo Clinic Drug Reference
 */

export const medicineDatabase = {
  acetaminophen: {
    name: 'Acetaminophen (Tylenol/Paracetamol)',
    category: 'Analgesic / Antipyretic',
    uses: ['Pain relief', 'Fever reduction', 'Headache', 'Muscle aches', 'Toothache'],
    dosage: {
      adults: '500-1000mg every 4-6 hours. Max 4000mg/day.',
      children: '10-15mg/kg every 4-6 hours. Follow weight-based chart.',
    },
    sideEffects: ['Rare at normal doses', 'Liver damage (overdose)', 'Allergic reaction (rare)', 'Nausea'],
    warnings: ['Do NOT exceed 4000mg/day', 'Avoid with alcohol', 'Check other medicines for hidden acetaminophen', 'Reduce dose in liver disease'],
    interactions: ['Warfarin (blood thinner)', 'Alcohol', 'Other acetaminophen-containing products'],
  },

  ibuprofen: {
    name: 'Ibuprofen (Advil/Motrin)',
    category: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    uses: ['Pain relief', 'Inflammation reduction', 'Fever', 'Headache', 'Menstrual cramps', 'Arthritis'],
    dosage: {
      adults: '200-400mg every 4-6 hours. Max 1200mg/day (OTC).',
      children: '5-10mg/kg every 6-8 hours. Not for children under 6 months.',
    },
    sideEffects: ['Stomach upset/pain', 'Nausea', 'Dizziness', 'Heartburn', 'Kidney issues (long-term)', 'Increased bleeding risk'],
    warnings: ['Take with food', 'Avoid if kidney disease', 'Not for 3rd trimester pregnancy', 'Increased cardiovascular risk with long-term use'],
    interactions: ['Blood thinners', 'Aspirin', 'ACE inhibitors', 'Lithium', 'Methotrexate'],
  },

  aspirin: {
    name: 'Aspirin (Bayer)',
    category: 'NSAID / Antiplatelet',
    uses: ['Pain relief', 'Fever', 'Inflammation', 'Heart attack prevention (low-dose)', 'Blood clot prevention'],
    dosage: {
      adults: 'Pain: 325-650mg every 4-6 hours. Heart: 81mg daily. Max 4000mg/day.',
      children: 'NOT recommended for children under 18 (Reye syndrome risk).',
    },
    sideEffects: ['Stomach irritation/bleeding', 'Ringing in ears (tinnitus)', 'Easy bruising', 'Allergic reactions'],
    warnings: ['NOT for children (Reye syndrome)', 'Stop before surgery', 'Avoid with bleeding disorders', 'Take with food'],
    interactions: ['Blood thinners', 'Ibuprofen', 'Methotrexate', 'SSRIs', 'Corticosteroids'],
  },

  diphenhydramine: {
    name: 'Diphenhydramine (Benadryl)',
    category: 'Antihistamine',
    uses: ['Allergy relief', 'Itching', 'Hives', 'Sleep aid', 'Motion sickness', 'Cold symptoms'],
    dosage: {
      adults: '25-50mg every 4-6 hours. Max 300mg/day.',
      children: '6-12 years: 12.5-25mg every 4-6 hours. Not for <2 years.',
    },
    sideEffects: ['Drowsiness', 'Dry mouth', 'Dizziness', 'Blurred vision', 'Constipation', 'Urinary retention'],
    warnings: ['Causes drowsiness - don\'t drive', 'Avoid with alcohol', 'Use caution in elderly', 'Can worsen glaucoma'],
    interactions: ['Alcohol', 'Sedatives', 'MAO inhibitors', 'Other antihistamines', 'Anticholinergic drugs'],
  },

  omeprazole: {
    name: 'Omeprazole (Prilosec)',
    category: 'Proton Pump Inhibitor (PPI)',
    uses: ['Heartburn/GERD', 'Stomach ulcers', 'Acid reflux', 'Zollinger-Ellison syndrome'],
    dosage: {
      adults: '20mg once daily before breakfast. 14-day courses for OTC use.',
      children: 'Weight-based dosing by physician only.',
    },
    sideEffects: ['Headache', 'Nausea', 'Diarrhea', 'Stomach pain', 'Vitamin B12 deficiency (long-term)', 'Bone fracture risk (long-term)'],
    warnings: ['Not for immediate heartburn relief', 'Don\'t use > 14 days without doctor', 'May mask stomach cancer symptoms', 'Low magnesium risk with long-term use'],
    interactions: ['Clopidogrel', 'Methotrexate', 'Certain antifungals', 'HIV medications'],
  },

  loratadine: {
    name: 'Loratadine (Claritin)',
    category: 'Antihistamine (Non-drowsy)',
    uses: ['Seasonal allergies', 'Hay fever', 'Hives', 'Sneezing', 'Runny nose', 'Itchy eyes'],
    dosage: {
      adults: '10mg once daily.',
      children: '2-5 years: 5mg daily. 6+ years: 10mg daily.',
    },
    sideEffects: ['Headache', 'Drowsiness (less than older antihistamines)', 'Dry mouth', 'Fatigue', 'Nervousness (children)'],
    warnings: ['Adjust dose in liver/kidney disease', 'Generally safe but consult doctor if pregnant'],
    interactions: ['Erythromycin', 'Ketoconazole', 'Cimetidine'],
  },

  amoxicillin: {
    name: 'Amoxicillin',
    category: 'Antibiotic (Penicillin-type)',
    uses: ['Bacterial infections', 'Ear infections', 'Strep throat', 'Urinary tract infections', 'Pneumonia', 'H. pylori'],
    dosage: {
      adults: '250-500mg every 8 hours, or 500-875mg every 12 hours.',
      children: '25-50mg/kg/day divided into doses every 8-12 hours.',
    },
    sideEffects: ['Diarrhea', 'Nausea', 'Rash', 'Vomiting', 'Yeast infection', 'Allergic reaction'],
    warnings: ['PRESCRIPTION ONLY', 'Complete full course', 'Check for penicillin allergy', 'May reduce birth control effectiveness'],
    interactions: ['Methotrexate', 'Blood thinners', 'Probenecid', 'Oral contraceptives'],
  },

  metformin: {
    name: 'Metformin (Glucophage)',
    category: 'Antidiabetic (Biguanide)',
    uses: ['Type 2 Diabetes', 'Blood sugar control', 'PCOS (off-label)', 'Prediabetes'],
    dosage: {
      adults: 'Start 500mg twice daily with meals. Max 2550mg/day.',
      children: '10+ years: Start 500mg twice daily. Max 2000mg/day.',
    },
    sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Metallic taste', 'Vitamin B12 deficiency', 'Lactic acidosis (rare, serious)'],
    warnings: ['PRESCRIPTION ONLY', 'Stop before contrast dye procedures', 'Avoid with kidney disease', 'Avoid excess alcohol', 'Monitor kidney function'],
    interactions: ['Alcohol', 'Contrast dyes', 'Carbonic anhydrase inhibitors', 'Certain heart medications'],
  },
};

// Medicine keyword mapping
export const medicineKeywords = {
  'tylenol': 'acetaminophen',
  'paracetamol': 'acetaminophen',
  'advil': 'ibuprofen',
  'motrin': 'ibuprofen',
  'bayer': 'aspirin',
  'benadryl': 'diphenhydramine',
  'prilosec': 'omeprazole',
  'claritin': 'loratadine',
  'glucophage': 'metformin',
  'pain reliever': 'acetaminophen',
  'fever reducer': 'acetaminophen',
  'allergy': 'loratadine',
  'antibiotic': 'amoxicillin',
  'diabetes': 'metformin',
  'heartburn': 'omeprazole',
  'acid reflux': 'omeprazole',
};
