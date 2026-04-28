import type { MockEmail } from '../data/mockEmails';

export type Classification = {
  priority: 'high' | 'normal';
  reason: string | null;
  category: 'academic' | 'recruiting' | 'deadline' | 'noise' | 'normal';
};

// Matched as whole-word patterns (not substrings) to avoid "due to", "today at", etc.
const URGENCY_PATTERNS = [
  /\bdeadline\b/, /\bdue\s+(date|by|on|tonight|tomorrow)\b/, /\burgent\b/, /\basap\b/,
  /\bdue tonight\b/, /\bfinal reminder\b/, /\blast chance\b/, /\baction required\b/,
  /\bexpires\b/, /\bregistration closes\b/, /\bcloses in\b/, /\btoday\b.*\b(due|deadline|submit|register|expires|last)\b/,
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

function hasUrgency(text: string): boolean {
  const lower = text.toLowerCase();
  return URGENCY_PATTERNS.some((re) => re.test(lower));
}

export function classify(email: MockEmail): Classification {
  const domain = getDomain(email.senderEmail);
  const localPart = getLocalPart(email.senderEmail);
  const combined = `${email.subject} ${email.snippet}`.toLowerCase();

  // Noise filter: force normal
  const isNoiseLocal = NOISE_LOCAL_PARTS.includes(localPart);
  const hasUnsubscribe = email.snippet.toLowerCase().includes('unsubscribe');
  const urgencyMatch = hasUrgency(combined);
  if (isNoiseLocal && !(urgencyMatch && !hasUnsubscribe)) {
    return { priority: 'normal', reason: null, category: 'noise' };
  }
  if (hasUnsubscribe && !urgencyMatch) {
    return { priority: 'normal', reason: null, category: 'noise' };
  }

  // Recruiting
  if (
    RECRUITING_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d)) ||
    matchesAny(combined, RECRUITING_SUBJECT_KEYWORDS)
  ) {
    if (!(isNoiseLocal && hasUnsubscribe)) {
      return { priority: 'high', reason: 'Recruiter or interview', category: 'recruiting' };
    }
  }

  // Academic
  if (domain.endsWith('.edu') && matchesAny(combined, ACADEMIC_KEYWORDS)) {
    const reason = urgencyMatch ? 'Class deadline' : 'From your professor';
    return { priority: 'high', reason, category: 'academic' };
  }

  // Urgency patterns
  if (urgencyMatch) {
    return { priority: 'high', reason: 'Contains deadline language', category: 'deadline' };
  }

  return { priority: 'normal', reason: null, category: 'normal' };
}
