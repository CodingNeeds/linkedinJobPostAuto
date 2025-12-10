/**
 * Dummy messages data for Automation Inbox
 * Rich dataset with 60 email records scraped from LinkedIn job offers
 */

const companies = [
  { name: 'Google', domain: 'google.com', logo: 'https://logo.clearbit.com/google.com' },
  { name: 'Meta', domain: 'meta.com', logo: 'https://logo.clearbit.com/meta.com' },
  { name: 'Apple', domain: 'apple.com', logo: 'https://logo.clearbit.com/apple.com' },
  { name: 'Microsoft', domain: 'microsoft.com', logo: 'https://logo.clearbit.com/microsoft.com' },
  { name: 'Amazon', domain: 'amazon.com', logo: 'https://logo.clearbit.com/amazon.com' },
  { name: 'Netflix', domain: 'netflix.com', logo: 'https://logo.clearbit.com/netflix.com' },
  { name: 'Spotify', domain: 'spotify.com', logo: 'https://logo.clearbit.com/spotify.com' },
  { name: 'Stripe', domain: 'stripe.com', logo: 'https://logo.clearbit.com/stripe.com' },
  { name: 'Airbnb', domain: 'airbnb.com', logo: 'https://logo.clearbit.com/airbnb.com' },
  { name: 'Uber', domain: 'uber.com', logo: 'https://logo.clearbit.com/uber.com' },
  { name: 'Slack', domain: 'slack.com', logo: 'https://logo.clearbit.com/slack.com' },
  { name: 'Notion', domain: 'notion.so', logo: 'https://logo.clearbit.com/notion.so' },
  { name: 'Figma', domain: 'figma.com', logo: 'https://logo.clearbit.com/figma.com' },
  { name: 'Vercel', domain: 'vercel.com', logo: 'https://logo.clearbit.com/vercel.com' },
  { name: 'GitHub', domain: 'github.com', logo: 'https://logo.clearbit.com/github.com' },
  { name: 'Linear', domain: 'linear.app', logo: 'https://logo.clearbit.com/linear.app' },
  { name: 'Datadog', domain: 'datadoghq.com', logo: 'https://logo.clearbit.com/datadoghq.com' },
  { name: 'Twilio', domain: 'twilio.com', logo: 'https://logo.clearbit.com/twilio.com' },
  { name: 'Shopify', domain: 'shopify.com', logo: 'https://logo.clearbit.com/shopify.com' },
  { name: 'Square', domain: 'squareup.com', logo: 'https://logo.clearbit.com/squareup.com' },
];

const roles = [
  'Senior Frontend Engineer',
  'Full Stack Developer',
  'Staff Software Engineer',
  'Engineering Manager',
  'Principal Engineer',
  'DevOps Engineer',
  'Machine Learning Engineer',
  'Data Scientist',
  'Product Designer',
  'Technical Program Manager',
  'Site Reliability Engineer',
  'Backend Engineer',
  'Mobile Developer',
  'Cloud Architect',
  'Security Engineer',
];

const statuses = ['draft', 'scheduled', 'pending', 'sent', 'delivered', 'opened', 'replied', 'failed', 'bounced'];

const tags = [
  'high-priority',
  'follow-up',
  'remote',
  'hybrid',
  'onsite',
  'startup',
  'enterprise',
  'series-a',
  'series-b',
  'public',
  'unicorn',
  'referral',
  'cold-outreach',
  'warm-intro',
  'recruiter',
];

const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Seattle, WA',
  'Austin, TX',
  'Los Angeles, CA',
  'Boston, MA',
  'Denver, CO',
  'Chicago, IL',
  'Remote - US',
  'Remote - Worldwide',
  'London, UK',
  'Berlin, Germany',
  'Toronto, Canada',
  'Singapore',
  'Sydney, Australia',
];

const salaryRanges = [
  '$120k - $150k',
  '$150k - $180k',
  '$180k - $220k',
  '$200k - $250k',
  '$250k - $300k',
  '$300k - $350k',
  '$350k - $400k',
  '$400k+',
];

const recruiterNames = [
  'Sarah Chen', 'Michael Rodriguez', 'Emily Watson', 'David Kim', 'Jessica Taylor',
  'Chris Anderson', 'Amanda Foster', 'Ryan Mitchell', 'Lauren Hayes', 'Brandon Lee',
  'Nicole Martinez', 'Kevin Thompson', 'Stephanie Garcia', 'Jason Brown', 'Melissa White',
  'Andrew Davis', 'Rachel Green', 'Daniel Wilson', 'Christina Moore', 'Matthew Clark',
];

const emailTemplates = [
  {
    subject: 'Exciting {{role}} Opportunity at {{company}}',
    body: `Hi {{recruiterName}},

I hope this message finds you well. I recently came across the {{role}} position at {{company}} on LinkedIn and I'm very excited about the opportunity.

With my background in building scalable applications and leading cross-functional teams, I believe I would be a great fit for this role. I'm particularly drawn to {{company}}'s commitment to innovation and the impact your team is making in the industry.

Key highlights from my experience:
• Led development of systems handling 10M+ daily active users
• Reduced infrastructure costs by 40% through architectural improvements
• Mentored junior engineers and established best practices

I'd love to schedule a brief call to discuss how my skills align with your team's needs. Would you have 15-20 minutes available this week?

Looking forward to connecting!

Best regards,
[Your Name]`,
  },
  {
    subject: 'Application for {{role}} - Passionate About {{company}}\'s Mission',
    body: `Dear {{recruiterName}},

I'm reaching out regarding the {{role}} opportunity at {{company}}. Your company's approach to solving complex problems at scale really resonates with my professional philosophy.

I bring {{experience}} years of experience in software development with a focus on clean architecture and user-centric design. My recent work includes:

• Architecting microservices handling 1B+ API calls monthly
• Implementing CI/CD pipelines reducing deployment time by 70%
• Building real-time analytics dashboards processing terabytes of data

I'm impressed by {{company}}'s recent achievements and would be thrilled to contribute to your continued success.

Would you be open to a conversation about this role?

Warm regards,
[Your Name]`,
  },
  {
    subject: 'Re: {{role}} Position - Following Up',
    body: `Hi {{recruiterName}},

I wanted to follow up on my previous message about the {{role}} position at {{company}}.

I remain very interested in this opportunity and believe my experience aligns well with what you're looking for. I've been following {{company}}'s recent product launches and am excited about the direction the team is heading.

Please let me know if there's any additional information I can provide or if you'd like to schedule a call.

Thank you for your time!

Best,
[Your Name]`,
  },
];

function randomFromArray(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateAIScore() {
  const base = Math.random();
  // Weighted towards higher scores (quality leads)
  return Math.round((0.4 + base * 0.6) * 100);
}

function generateDate(daysFromNow) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  date.setHours(randomNumber(8, 18), randomNumber(0, 59), 0, 0);
  return date.toISOString();
}

function generateMessageId() {
  return 'msg_' + Math.random().toString(36).substr(2, 12);
}

function generateTags() {
  const numTags = randomNumber(1, 4);
  const shuffled = [...tags].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, numTags);
}

function interpolateTemplate(template, data) {
  let result = template;
  Object.keys(data).forEach(key => {
    result = result.replace(new RegExp(`{{${key}}}`, 'g'), data[key]);
  });
  return result;
}

export function generateMessages(count = 60) {
  const messages = [];
  
  for (let i = 0; i < count; i++) {
    const company = randomFromArray(companies);
    const role = randomFromArray(roles);
    const status = randomFromArray(statuses);
    const recruiter = randomFromArray(recruiterNames);
    const template = randomFromArray(emailTemplates);
    const experience = randomNumber(5, 15);
    
    const templateData = {
      company: company.name,
      role: role,
      recruiterName: recruiter,
      experience: experience.toString(),
    };
    
    const daysOffset = status === 'draft' ? randomNumber(0, 7) : 
                       status === 'scheduled' ? randomNumber(1, 14) :
                       randomNumber(-30, 0);
    
    const message = {
      id: generateMessageId(),
      company: {
        name: company.name,
        domain: company.domain,
        logo: company.logo,
      },
      role: role,
      location: randomFromArray(locations),
      salaryRange: randomFromArray(salaryRanges),
      recruiter: {
        name: recruiter,
        email: `${recruiter.toLowerCase().replace(' ', '.')}@${company.domain}`,
        linkedIn: `https://linkedin.com/in/${recruiter.toLowerCase().replace(' ', '-')}`,
      },
      email: {
        subject: interpolateTemplate(template.subject, templateData),
        body: interpolateTemplate(template.body, templateData),
        to: `${recruiter.toLowerCase().replace(' ', '.')}@${company.domain}`,
        cc: Math.random() > 0.7 ? `hr@${company.domain}` : null,
      },
      status: status,
      aiScore: generateAIScore(),
      aiAnalysis: {
        matchScore: randomNumber(70, 99),
        keywordMatch: randomNumber(60, 95),
        seniorityFit: randomNumber(65, 100),
        industryRelevance: randomNumber(55, 98),
        responselikelihood: randomNumber(40, 90),
      },
      tags: generateTags(),
      workflowId: `wf_${randomNumber(1, 5)}`,
      scheduledAt: status === 'scheduled' ? generateDate(randomNumber(1, 14)) : null,
      sentAt: ['sent', 'delivered', 'opened', 'replied'].includes(status) ? generateDate(randomNumber(-14, -1)) : null,
      openedAt: ['opened', 'replied'].includes(status) ? generateDate(randomNumber(-7, 0)) : null,
      repliedAt: status === 'replied' ? generateDate(randomNumber(-3, 0)) : null,
      createdAt: generateDate(randomNumber(-60, -1)),
      updatedAt: generateDate(randomNumber(-7, 0)),
      metadata: {
        source: 'linkedin',
        jobPostUrl: `https://linkedin.com/jobs/view/${randomNumber(1000000, 9999999)}`,
        scrapedAt: generateDate(randomNumber(-30, -1)),
        version: randomNumber(1, 3),
      },
    };
    
    messages.push(message);
  }
  
  // Sort by creation date descending
  return messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// Pre-generated dataset
export const messages = generateMessages(60);

// Status configuration for UI
export const statusConfig = {
  draft: { label: 'Draft', color: '#6b7280', bgColor: '#f3f4f6', icon: '✏️' },
  scheduled: { label: 'Scheduled', color: '#8b5cf6', bgColor: '#f5f3ff', icon: '📅' },
  pending: { label: 'Pending', color: '#f59e0b', bgColor: '#fffbeb', icon: '⏳' },
  sent: { label: 'Sent', color: '#3b82f6', bgColor: '#eff6ff', icon: '📤' },
  delivered: { label: 'Delivered', color: '#10b981', bgColor: '#ecfdf5', icon: '✅' },
  opened: { label: 'Opened', color: '#06b6d4', bgColor: '#ecfeff', icon: '👁️' },
  replied: { label: 'Replied', color: '#22c55e', bgColor: '#f0fdf4', icon: '💬' },
  failed: { label: 'Failed', color: '#ef4444', bgColor: '#fef2f2', icon: '❌' },
  bounced: { label: 'Bounced', color: '#f97316', bgColor: '#fff7ed', icon: '↩️' },
};

// Filter options
export const filterOptions = {
  status: Object.keys(statusConfig),
  tags: tags,
  companies: companies.map(c => c.name),
  locations: locations,
  salaryRanges: salaryRanges,
};

// Sort options
export const sortOptions = [
  { value: 'createdAt-desc', label: 'Newest First' },
  { value: 'createdAt-asc', label: 'Oldest First' },
  { value: 'aiScore-desc', label: 'Highest AI Score' },
  { value: 'aiScore-asc', label: 'Lowest AI Score' },
  { value: 'company-asc', label: 'Company A-Z' },
  { value: 'company-desc', label: 'Company Z-A' },
  { value: 'scheduledAt-asc', label: 'Scheduled Soonest' },
  { value: 'status-asc', label: 'Status' },
];

export default messages;
