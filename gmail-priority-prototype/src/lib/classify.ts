import type { MockEmail } from '../data/mockEmails';

export type SmartCategory = 'school' | 'finance' | 'work' | 'personal' | 'shopping' | 'noise';

export type Classification = {
  priority: 'high' | 'normal';
  reason: string | null;
  category: 'academic' | 'recruiting' | 'deadline' | 'noise' | 'normal';
  smartCategory: SmartCategory;
};

// Matched as whole-word patterns to avoid "due to", etc.
const URGENCY_PATTERNS = [
  /\bdeadline\b/, /\bdue\s+(date|by|on|tonight|tomorrow)\b/, /\burgent\b/, /\basap\b/,
  /\bdue tonight\b/, /\bfinal reminder\b/, /\blast chance\b/, /\baction required\b/,
  /\bexpires\b/, /\bregistration closes\b/, /\bcloses in\b/,
  /\btoday\b.*\b(due|deadline|submit|register|expires|last)\b/,
  /\b(submit|complete|respond|register)\b.*\bby\b.*\b(today|tomorrow|monday|friday|sunday)\b/,
  /\bcoding challenge\b.*\bexpires?\b/,
];

const ACADEMIC_KEYWORDS = [
  'assignment', 'homework', 'exam', 'grade', 'project',
  'lecture', 'office hours', 'syllabus', 'course',
];

const RECRUITING_DOMAINS = [
  'greenhouse.io', 'lever.co', 'ashbyhq.com',
  'workday.com', 'myworkdayjobs.com',
];

const RECRUITING_SUBJECT_KEYWORDS = [
  'interview', 'offer', 'next steps', 'coding challenge',
  'phone screen', 'onsite', 'recruiting', 'hire', 'position',
];

const NOISE_LOCAL_PARTS = [
  'noreply', 'no-reply', 'newsletter', 'marketing',
  'promotions', 'notifications', 'shipment-tracking', 'rewards', 'team',
];

// Smart category keyword lists
const SCHOOL_KEYWORDS = [
  'assignment', 'homework', 'exam', 'grade', 'midterm', 'final',
  'lecture', 'office hours', 'syllabus', 'course', 'class', 'tuition',
  'registration', 'fafsa', 'financial aid', 'registrar', 'canvas',
  'coursera', 'student', 'professor', 'professor',
];

const SCHOOL_DOMAINS = ['.edu', 'coursera.org', 'canvas'];

const FINANCE_KEYWORDS = [
  'payment', 'invoice', 'receipt', 'billing', 'statement', 'balance',
  'transaction', 'transfer', 'paid you', 'deposited', 'refund',
  'subscription', 'charge', 'bank', 'account',
];

const FINANCE_DOMAINS = [
  'venmo.com', 'paypal.com', 'zelle.com', 'chase.com',
  'wellsfargo.com', 'bankofamerica.com',
];

const WORK_KEYWORDS = [
  'pull request', 'deploy', 'standup', 'sprint', 'meeting',
  'onboarding', 'github', 'jira', 'linear',
];

const WORK_DOMAINS = [
  'github.com', 'linkedin.com', 'slack.com',
  'notion.so', 'atlassian.com',
];

const SHOPPING_KEYWORDS = [
  'order', 'delivery', 'shipped', 'package', 'tracking',
  'purchase', 'checkout', 'cart', 'delivered', 'your order',
];

const SHOPPING_DOMAINS = [
  'amazon.com', 'target.com', 'nike.com', 'hm.com',
  'bathandbodyworks.com', 'doordash.com', 'uber.com',
  'starbucks.com',
];

function getLocalPart(email: string): string {
  return email.split('@')[0].toLowerCase();
}

function getDomain(email: string): string {
  return (email.split('@')[1] || '').toLowerCase();
}

function matchesAny(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
}

function matchesAnyWord(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((kw) => new RegExp(`\\b${kw.replace(/\s+/g, '\\s+')}\\b`).test(lower));
}

function hasUrgency(text: string): boolean {
  const lower = text.toLowerCase();
  return URGENCY_PATTERNS.some((re) => re.test(lower));
}

function getSmartCategory(email: MockEmail): SmartCategory {
  const domain = getDomain(email.senderEmail);
  const combined = `${email.subject} ${email.snippet} ${email.senderEmail}`.toLowerCase();
  const hasUnsubscribe = email.snippet.toLowerCase().includes('unsubscribe');

  // School
  if (
    SCHOOL_DOMAINS.some((d) => domain.endsWith(d) || domain.includes(d)) ||
    matchesAnyWord(combined, SCHOOL_KEYWORDS)
  ) {
    return 'school';
  }

  // Work (recruiting + work tools)
  if (
    RECRUITING_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d)) ||
    WORK_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d)) ||
    matchesAny(combined, RECRUITING_SUBJECT_KEYWORDS) ||
    matchesAny(combined, WORK_KEYWORDS)
  ) {
    return 'work';
  }

  // Finance
  if (
    FINANCE_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d)) ||
    matchesAny(combined, FINANCE_KEYWORDS)
  ) {
    return 'finance';
  }

  // Shopping
  if (
    SHOPPING_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d)) ||
    matchesAny(combined, SHOPPING_KEYWORDS)
  ) {
    return 'shopping';
  }

  // Noise (newsletters, promos, unsubscribe content)
  if (hasUnsubscribe || matchesAny(combined, ['newsletter', 'digest', 'weekly', 'monthly', 'wrapped', 'recap'])) {
    return 'noise';
  }

  return 'personal';
}

export function classify(email: MockEmail): Classification {
  const domain = getDomain(email.senderEmail);
  const localPart = getLocalPart(email.senderEmail);
  const combined = `${email.subject} ${email.snippet}`.toLowerCase();
  const smartCategory = getSmartCategory(email);

  // Noise filter: force normal priority
  const isNoiseLocal = NOISE_LOCAL_PARTS.includes(localPart);
  const hasUnsubscribe = email.snippet.toLowerCase().includes('unsubscribe');
  const urgencyMatch = hasUrgency(combined);
  if (isNoiseLocal && !(urgencyMatch && !hasUnsubscribe)) {
    return { priority: 'normal', reason: null, category: 'noise', smartCategory };
  }
  if (hasUnsubscribe && !urgencyMatch) {
    return { priority: 'normal', reason: null, category: 'noise', smartCategory };
  }

  // Recruiting
  if (
    RECRUITING_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d)) ||
    matchesAny(combined, RECRUITING_SUBJECT_KEYWORDS)
  ) {
    if (!(isNoiseLocal && hasUnsubscribe)) {
      return { priority: 'high', reason: 'Recruiter or interview', category: 'recruiting', smartCategory };
    }
  }

  // Academic
  if (domain.endsWith('.edu') && matchesAny(combined, ACADEMIC_KEYWORDS)) {
    const reason = urgencyMatch ? 'Class deadline' : 'From your professor';
    return { priority: 'high', reason, category: 'academic', smartCategory };
  }

  // Urgency patterns
  if (urgencyMatch) {
    return { priority: 'high', reason: 'Contains deadline language', category: 'deadline', smartCategory };
  }

  return { priority: 'normal', reason: null, category: 'normal', smartCategory };
}
