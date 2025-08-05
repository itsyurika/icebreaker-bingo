import { Prompt, PromptsFile } from '@/types';

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateBingoCard(prompts: PromptsFile): Prompt[] {
  // Combine all prompts with their categories
  const allPrompts: Prompt[] = [
    ...prompts.personal.map(text => ({ category: 'personal' as const, text })),
    ...prompts.random.map(text => ({ category: 'random' as const, text })),
    ...prompts.company.map(text => ({ category: 'company' as const, text }))
  ];

  // Ensure we have enough prompts
  if (allPrompts.length < 25) {
    throw new Error('Not enough prompts to generate a 5x5 bingo card');
  }

  // Shuffle and take 25 unique prompts
  const shuffled = shuffleArray(allPrompts);
  const selectedPrompts = shuffled.slice(0, 25);

  // Ensure category distribution (at least 5 from each category if possible)
  const personalPrompts = shuffled.filter(p => p.category === 'personal');
  const randomPrompts = shuffled.filter(p => p.category === 'random');
  const companyPrompts = shuffled.filter(p => p.category === 'company');

  // If we have enough prompts in each category, ensure better distribution
  if (personalPrompts.length >= 8 && randomPrompts.length >= 8 && companyPrompts.length >= 8) {
    const balancedCard: Prompt[] = [
      ...personalPrompts.slice(0, 8),
      ...randomPrompts.slice(0, 8),
      ...companyPrompts.slice(0, 8),
      ...shuffled.filter(p => 
        !personalPrompts.slice(0, 8).includes(p) &&
        !randomPrompts.slice(0, 8).includes(p) &&
        !companyPrompts.slice(0, 8).includes(p)
      ).slice(0, 1)
    ];
    
    return shuffleArray(balancedCard);
  }

  return selectedPrompts;
}

export function validatePromptsForCardGeneration(prompts: PromptsFile): { 
  valid: boolean; 
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check minimum requirements
  if (prompts.personal.length < 5) errors.push('Personal category needs at least 5 prompts');
  if (prompts.random.length < 5) errors.push('Random category needs at least 5 prompts');
  if (prompts.company.length < 5) errors.push('Company category needs at least 5 prompts');

  const totalPrompts = prompts.personal.length + prompts.random.length + prompts.company.length;
  if (totalPrompts < 25) {
    errors.push(`Total prompts (${totalPrompts}) must be at least 25 for unique bingo cards`);
  }

  // Check for better distribution
  if (prompts.personal.length < 8) warnings.push('Personal category has fewer than 8 prompts - consider adding more for better variety');
  if (prompts.random.length < 8) warnings.push('Random category has fewer than 8 prompts - consider adding more for better variety');
  if (prompts.company.length < 8) warnings.push('Company category has fewer than 8 prompts - consider adding more for better variety');

  // Check for uniqueness
  const allPrompts = [...prompts.personal, ...prompts.random, ...prompts.company];
  const uniquePrompts = new Set(allPrompts);
  if (uniquePrompts.size !== allPrompts.length) {
    warnings.push('Some prompts are duplicated across categories');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}