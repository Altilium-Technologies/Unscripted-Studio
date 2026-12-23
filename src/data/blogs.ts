import type { BlogArticle, BlogCategory } from '../types/blog';

export const blogCategories: readonly BlogCategory[] = [
  'All',
  'Podcasting',
  'Production',
  'Content Creation',
];

export const articles: readonly BlogArticle[] = [
  {
    slug: 'start-your-podcast',
    title: 'How to Start Your Own Podcast',
    category: 'Podcasting',
    date: '12 Dec 2026',
    image: 'lounge',
    summary: 'Take an idea from your notebook to the microphone.',
    sections: [
      {
        heading: 'Define your voice',
        body: 'Choose a topic you care about and the audience you want to reach. Write a short description of what listeners will gain.',
      },
      {
        heading: 'Plan the first episodes',
        body: 'Outline three topics, decide on a format and prepare a few thoughtful questions. Leave space for natural conversation.',
      },
      {
        heading: 'Record, publish, learn',
        body: 'Test your recording setup, listen back and make one improvement each episode. A sustainable publishing rhythm matters more than perfection.',
      },
    ],
  },
  {
    slug: 'audio-quality',
    title: 'The Importance of Audio Quality in Podcasting',
    category: 'Production',
    date: '10 Dec 2026',
    image: 'mic',
    summary: 'Great conversations deserve clear, considered sound.',
    sections: [
      {
        heading: 'Start in the right space',
        body: 'A controlled room reduces echo and distractions. Check the environment before recording begins.',
      },
      {
        heading: 'Mind the microphone',
        body: 'Keep your distance consistent, monitor with headphones, and make a short sound check before the conversation.',
      },
      {
        heading: 'Polish the final recording',
        body: 'Balance levels, clean up distracting noise and preserve the natural character of the voices.',
      },
    ],
  },
  {
    slug: 'podcast-tips',
    title: 'Podcasting Tips for Beginners',
    category: 'Podcasting',
    date: '08 Dec 2026',
    image: 'audio',
    summary: 'Small changes that make a big difference in your first episodes.',
    sections: [
      {
        heading: 'Ask open questions',
        body: 'Prepare prompts that invite stories rather than one-word answers.',
      },
      {
        heading: 'Listen actively',
        body: 'Give your guest room to speak and follow interesting ideas naturally.',
      },
      {
        heading: 'Build a routine',
        body: 'Use a checklist, record a test and review the finished episode for improvement.',
      },
    ],
  },
  {
    slug: 'engaging-reels',
    title: 'How to Create Engaging Instagram Reels',
    category: 'Content Creation',
    date: '05 Dec 2026',
    image: 'reels',
    summary: 'Make a single idea stand out in short-form video.',
    sections: [
      {
        heading: 'Start with one idea',
        body: 'Give viewers a reason to keep watching in the first few seconds.',
      },
      {
        heading: 'Shoot vertically',
        body: 'Plan the frame around the subject and leave space for readable captions.',
      },
      {
        heading: 'Edit for clarity',
        body: 'Remove unnecessary pauses, use clean audio and finish with a useful next step.',
      },
    ],
  },
  {
    slug: 'professional-video',
    title: 'Why Professional Video Production Matters',
    category: 'Production',
    date: '02 Dec 2026',
    image: 'camera',
    summary: 'The details that make content look and sound its best.',
    sections: [
      {
        heading: 'Plan the visual style',
        body: 'Lighting, framing and backdrop should all match the story.',
      },
      {
        heading: 'Capture reactions',
        body: 'Multiple camera perspectives allow editors to emphasize meaningful moments.',
      },
      {
        heading: 'Create for the intended format',
        body: 'Plan the recording around how the final content will be watched.',
      },
    ],
  },
  {
    slug: 'first-recording',
    title: 'Preparing for Your First Podcast Recording',
    category: 'Podcasting',
    date: '29 Nov 2026',
    image: 'dressing',
    summary: 'Arrive ready to have a meaningful conversation.',
    sections: [
      {
        heading: 'Share your format',
        body: 'Let your production team know the number of guests, duration and intended output.',
      },
      {
        heading: 'Prepare talking points',
        body: 'Bring an outline and research rather than scripting every word.',
      },
      {
        heading: 'Arrive ready',
        body: 'Allow time to become comfortable with the setup and perform a sound check.',
      },
    ],
  },
];
