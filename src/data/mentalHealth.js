/**
 * Mental Health Resources - Breathing exercises, stress management, mindfulness
 * Sources: WHO Mental Health Guidelines, NIMH, APA
 */

export const mentalHealthResources = {
  breathing: {
    title: 'Breathing Exercises',
    description: 'Controlled breathing activates the parasympathetic nervous system, reducing stress and anxiety.',
    exercises: [
      {
        name: '4-7-8 Breathing (Relaxing Breath)',
        purpose: 'Reduces anxiety, helps fall asleep, calms fight-or-flight response',
        steps: [
          'Sit or lie comfortably. Place tongue tip behind upper front teeth.',
          'Exhale completely through your mouth with a whoosh sound.',
          'Close mouth. Inhale quietly through nose for 4 counts.',
          'Hold your breath for 7 counts.',
          'Exhale completely through mouth (whoosh) for 8 counts.',
          'This is one cycle. Repeat 3-4 times.',
        ],
        tip: 'Practice twice daily. The ratio matters more than the speed.',
      },
      {
        name: 'Box Breathing (4-4-4-4)',
        purpose: 'Used by Navy SEALs for stress management. Great for acute anxiety.',
        steps: [
          'Sit upright. Slowly exhale all air from lungs.',
          'Inhale slowly through nose for 4 counts.',
          'Hold breath for 4 counts.',
          'Exhale slowly through mouth for 4 counts.',
          'Hold (empty lungs) for 4 counts.',
          'Repeat for 4-5 cycles or until calm.',
        ],
        tip: 'Visualize tracing a box — each side is one phase.',
      },
      {
        name: 'Diaphragmatic (Belly) Breathing',
        purpose: 'Engages the diaphragm fully, promotes deep relaxation',
        steps: [
          'Lie down or sit comfortably. Place one hand on chest, one on belly.',
          'Breathe in slowly through nose — belly should rise, chest stays still.',
          'Exhale slowly through pursed lips — belly falls inward.',
          'Focus on the belly hand rising and falling.',
          'Inhale for 4 counts, exhale for 6 counts.',
          'Continue for 5-10 minutes.',
        ],
        tip: 'If chest moves more than belly, focus on pushing belly out during inhale.',
      },
    ],
  },

  grounding: {
    title: 'Grounding Techniques (5-4-3-2-1)',
    description: 'Grounding brings you back to the present moment during anxiety, panic, or dissociation.',
    exercises: [
      {
        name: '5-4-3-2-1 Sensory Grounding',
        purpose: 'Interrupts anxiety spirals by engaging all five senses',
        steps: [
          'LOOK: Name 5 things you can SEE around you.',
          'TOUCH: Name 4 things you can physically FEEL (chair, floor, fabric).',
          'LISTEN: Name 3 things you can HEAR right now.',
          'SMELL: Name 2 things you can SMELL (or like the smell of).',
          'TASTE: Name 1 thing you can TASTE (or take a sip of water).',
          'Take a deep breath. Notice how you feel now.',
        ],
        tip: 'Describe each item in detail to fully engage your attention.',
      },
      {
        name: 'Body Scan',
        purpose: 'Releases physical tension you may not realize you\'re holding',
        steps: [
          'Close your eyes. Take 3 deep breaths.',
          'Focus attention on the top of your head.',
          'Slowly scan down: forehead, eyes, jaw (release tension).',
          'Continue: neck, shoulders, arms, hands (let them relax).',
          'Continue: chest, stomach, hips (breathe into tight areas).',
          'Continue: thighs, knees, calves, feet.',
          'Notice areas of tension. Breathe into them and release.',
        ],
        tip: 'Spend extra time on areas where you hold stress (jaw, shoulders, stomach).',
      },
    ],
  },

  stress: {
    title: 'Stress Management Techniques',
    description: 'Evidence-based strategies for managing daily stress and preventing burnout.',
    techniques: [
      {
        name: 'Progressive Muscle Relaxation (PMR)',
        description: 'Systematically tense and release muscle groups to reduce physical stress.',
        steps: [
          'Find a quiet space. Sit or lie comfortably.',
          'Start with feet: Tense muscles tightly for 5 seconds.',
          'Release and notice the contrast for 10-15 seconds.',
          'Move up: calves → thighs → buttocks → abdomen.',
          'Continue: chest → hands (make fists) → arms → shoulders.',
          'Finish: neck → face (scrunch) → forehead.',
          'Take a final deep breath. Notice overall relaxation.',
        ],
      },
      {
        name: 'Journaling for Stress',
        description: 'Writing helps process emotions and gain perspective.',
        prompts: [
          'What is causing me stress right now? (List without judgment)',
          'What is within my control? What is not?',
          'What am I grateful for today? (3 things)',
          'What would I tell a friend in my situation?',
          'What is one small step I can take right now?',
        ],
      },
      {
        name: 'The STOP Technique',
        description: 'Quick mindfulness technique for stressful moments.',
        steps: [
          'S - STOP what you\'re doing. Pause.',
          'T - TAKE a breath. One deep, slow breath.',
          'O - OBSERVE. What are you thinking? Feeling? Sensing?',
          'P - PROCEED with awareness. Choose your response intentionally.',
        ],
      },
    ],
  },

  sleep: {
    title: 'Sleep Hygiene Tips',
    description: 'Good sleep is foundational to mental health. These evidence-based tips improve sleep quality.',
    tips: [
      'Keep a consistent sleep schedule (same time, even weekends)',
      'Create a cool, dark, quiet sleep environment',
      'No screens 30-60 minutes before bed (blue light disrupts melatonin)',
      'Avoid caffeine after 2 PM',
      'Exercise regularly, but not within 3 hours of bedtime',
      'Practice a wind-down routine (reading, stretching, warm bath)',
      'If not asleep after 20 minutes, get up and do something calm until sleepy',
      'Limit naps to 20 minutes before 3 PM',
      'Avoid alcohol before bed (disrupts sleep cycles)',
      'Write tomorrow\'s to-do list before bed to quiet the mind',
    ],
  },

  crisis: {
    title: 'Crisis Resources',
    description: 'If you or someone you know is in crisis, help is available 24/7.',
    resources: [
      { name: 'National Suicide Prevention Lifeline', contact: '988 (call or text)', available: '24/7' },
      { name: 'Crisis Text Line', contact: 'Text HOME to 741741', available: '24/7' },
      { name: 'SAMHSA Helpline', contact: '1-800-662-4357', available: '24/7, free, confidential' },
      { name: 'Veterans Crisis Line', contact: '988, then press 1', available: '24/7' },
      { name: 'Trevor Project (LGBTQ+ Youth)', contact: '1-866-488-7386', available: '24/7' },
      { name: 'International Association for Suicide Prevention', contact: 'https://www.iasp.info/resources/Crisis_Centres/', available: 'Directory of worldwide hotlines' },
    ],
    message: 'You are not alone. Reaching out takes courage. These services are free, confidential, and available anytime.',
  },
};
