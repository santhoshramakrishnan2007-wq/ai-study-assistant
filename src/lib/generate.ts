import type { Question, StudyContent } from '@/types';

/**
 * Local content generator — builds structured study material for any topic
 * without any external API call. Content is generic but topic-aware so it
 * reads as useful study guidance for whatever the learner typed.
 */
export function generateStudyContent(rawTopic: string): StudyContent {
  const topic = rawTopic.trim();
  const T = topic.charAt(0).toUpperCase() + topic.slice(1);

  const notes = {
    title: T,
    definition: `${T} is a subject worth studying systematically: it has core ideas, a set of relationships between those ideas, and practical applications you can master with focused practice. Building a solid mental model of ${topic} starts with understanding what it is, how its pieces fit together, and where it is used.`,
    keyPoints: [
      `Start with the fundamentals: identify the core concepts of ${topic} and make sure you can define each one in your own words.`,
      `Learn the vocabulary: ${topic} has its own terminology, and knowing the exact meaning of each term makes everything else easier to follow.`,
      `Understand how the pieces connect: in ${topic}, individual ideas rarely stand alone — map how each concept relates to and depends on the others.`,
      `Work through concrete examples: applying ${topic} to real situations turns abstract theory into lasting, usable knowledge.`,
      `Practice actively: solving problems and explaining ${topic} out loud reveals gaps in your understanding far faster than re-reading notes.`,
    ],
    takeaways: [
      `Master the core definitions of ${topic} before moving to advanced material — everything builds on them.`,
      `Connect each new idea in ${topic} to something you already know; links make memory durable.`,
      `Test yourself regularly on ${topic} instead of just reviewing — active recall beats passive reading.`,
      `Revisit ${topic} in spaced sessions; short, repeated reviews beat one long cramming session.`,
    ],
  };

  const mcqs: Question[] = [
    {
      id: 'mcq-1',
      type: 'mcq',
      question: `What is the most effective first step when learning a new topic like ${topic}?`,
      options: [
        'Memorize advanced details before understanding the basics',
        'Understand the core concepts and key definitions',
        'Skip theory and jump straight into complex problems',
        'Read the material once and move on immediately',
      ],
      answer: 'Understand the core concepts and key definitions',
      explanation: `A strong grasp of the fundamentals of ${topic} provides the foundation every later idea builds on.`,
    },
    {
      id: 'mcq-2',
      type: 'mcq',
      question: `Which study method is proven to work best for retaining material like ${topic}?`,
      options: [
        'Re-reading the same notes repeatedly',
        'Highlighting every sentence in the textbook',
        'Active recall — testing yourself without looking',
        'Studying one long session the night before',
      ],
      answer: 'Active recall — testing yourself without looking',
      explanation: 'Retrieval practice strengthens memory far more than passive review techniques.',
    },
    {
      id: 'mcq-3',
      type: 'mcq',
      question: `When studying ${topic}, why is connecting new ideas to things you already know helpful?`,
      options: [
        'It replaces the need to review the material',
        'It makes the new information easier to remember',
        'It lets you skip the fundamentals entirely',
        'It guarantees you will never forget anything',
      ],
      answer: 'It makes the new information easier to remember',
      explanation: 'Association gives new facts existing "hooks" in memory, making recall faster and more reliable.',
    },
    {
      id: 'mcq-4',
      type: 'mcq',
      question: `You feel stuck on a difficult part of ${topic}. What is the best way forward?`,
      options: [
        'Avoid that part and hope it is not tested',
        'Memorize the words without understanding them',
        'Break it into smaller pieces and tackle each one',
        'Switch to a completely different subject forever',
      ],
      answer: 'Break it into smaller pieces and tackle each one',
      explanation: 'Decomposing complex material into manageable chunks reduces overload and builds confidence.',
    },
    {
      id: 'mcq-5',
      type: 'mcq',
      question: `Which revision schedule works best for mastering ${topic} over time?`,
      options: [
        'One intensive session the day before the exam',
        'Several short, spaced review sessions over weeks',
        'A single marathon session of ten hours',
        'No review at all after first learning it',
      ],
      answer: 'Several short, spaced review sessions over weeks',
      explanation: 'Spaced repetition dramatically improves long-term retention compared with cramming.',
    },
  ];

  const shorts: Question[] = [
    {
      id: 'short-1',
      type: 'short',
      question: `In your own words, briefly explain what ${topic} is and why it matters.`,
      answer: `A strong answer defines ${topic} clearly, mentions its core ideas, and gives one reason it is useful — for example, how it is applied in practice or what problems it solves.`,
    },
    {
      id: 'short-2',
      type: 'short',
      question: `Describe one real-world situation where understanding ${topic} would be useful, and how you would apply it.`,
      answer: `A strong answer picks a concrete scenario, identifies which concept from ${topic} applies, and explains the steps you would take to use that concept in the situation.`,
    },
    {
      id: 'short-3',
      type: 'short',
      question: `What strategy would you use to teach ${topic} to someone learning it for the first time, and why?`,
      answer: `A strong answer starts with the core definition, uses a simple example or analogy, builds up to how the ideas connect, and explains that teaching in stages prevents overwhelming the learner.`,
    },
  ];

  return { notes, questions: [...mcqs, ...shorts] };
}
