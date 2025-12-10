/**
 * n8n Workflow configurations for email automation
 * Dummy data representing different automation workflows
 */

export const workflows = [
  {
    id: 'wf_1',
    name: 'Cold Outreach - Tech Giants',
    description: 'Automated cold outreach sequence for FAANG and major tech companies',
    status: 'active',
    icon: '🚀',
    color: '#6366f1',
    n8nWebhookUrl: 'https://your-n8n-instance.com/webhook/tech-giants',
    triggers: {
      schedule: '0 9 * * 1-5', // 9 AM weekdays
      maxPerDay: 20,
      timezone: 'America/Los_Angeles',
    },
    steps: [
      { name: 'LinkedIn Scrape', type: 'trigger', status: 'completed' },
      { name: 'AI Scoring', type: 'process', status: 'completed' },
      { name: 'Template Selection', type: 'process', status: 'active' },
      { name: 'Email Send', type: 'action', status: 'pending' },
      { name: 'Follow-up Queue', type: 'action', status: 'pending' },
    ],
    stats: {
      totalSent: 847,
      delivered: 812,
      opened: 456,
      replied: 89,
      avgOpenRate: 56.2,
      avgReplyRate: 10.5,
    },
    createdAt: '2024-10-15T10:00:00Z',
    lastRun: '2024-12-10T09:00:00Z',
    nextRun: '2024-12-11T09:00:00Z',
  },
  {
    id: 'wf_2',
    name: 'Startup Warm Intro',
    description: 'Personalized outreach for Series A-C startups with warm introductions',
    status: 'active',
    icon: '🌱',
    color: '#10b981',
    n8nWebhookUrl: 'https://your-n8n-instance.com/webhook/startup-warm',
    triggers: {
      schedule: '0 10 * * 2,4', // 10 AM Tue, Thu
      maxPerDay: 10,
      timezone: 'America/New_York',
    },
    steps: [
      { name: 'Connection Check', type: 'trigger', status: 'completed' },
      { name: 'Mutual Finder', type: 'process', status: 'completed' },
      { name: 'Custom Template', type: 'process', status: 'completed' },
      { name: 'Send Email', type: 'action', status: 'active' },
    ],
    stats: {
      totalSent: 234,
      delivered: 228,
      opened: 189,
      replied: 67,
      avgOpenRate: 82.9,
      avgReplyRate: 29.4,
    },
    createdAt: '2024-11-01T14:00:00Z',
    lastRun: '2024-12-10T10:00:00Z',
    nextRun: '2024-12-12T10:00:00Z',
  },
  {
    id: 'wf_3',
    name: 'Recruiter Follow-up',
    description: 'Automated follow-up sequence for unanswered recruiter messages',
    status: 'active',
    icon: '📧',
    color: '#f59e0b',
    n8nWebhookUrl: 'https://your-n8n-instance.com/webhook/recruiter-followup',
    triggers: {
      schedule: '0 14 * * 1,3,5', // 2 PM Mon, Wed, Fri
      maxPerDay: 15,
      timezone: 'America/Chicago',
    },
    steps: [
      { name: 'Check No Reply', type: 'trigger', status: 'completed' },
      { name: 'Wait 3 Days', type: 'delay', status: 'completed' },
      { name: 'Generate Follow-up', type: 'process', status: 'active' },
      { name: 'Send Follow-up', type: 'action', status: 'pending' },
    ],
    stats: {
      totalSent: 156,
      delivered: 152,
      opened: 98,
      replied: 34,
      avgOpenRate: 64.5,
      avgReplyRate: 22.4,
    },
    createdAt: '2024-11-10T09:00:00Z',
    lastRun: '2024-12-09T14:00:00Z',
    nextRun: '2024-12-11T14:00:00Z',
  },
  {
    id: 'wf_4',
    name: 'Remote Opportunities',
    description: 'Targeted outreach for fully remote positions worldwide',
    status: 'paused',
    icon: '🌍',
    color: '#06b6d4',
    n8nWebhookUrl: 'https://your-n8n-instance.com/webhook/remote-jobs',
    triggers: {
      schedule: '0 8 * * *', // 8 AM daily
      maxPerDay: 25,
      timezone: 'UTC',
    },
    steps: [
      { name: 'Remote Filter', type: 'trigger', status: 'completed' },
      { name: 'Timezone Match', type: 'process', status: 'completed' },
      { name: 'Email Compose', type: 'process', status: 'paused' },
      { name: 'Schedule Send', type: 'action', status: 'paused' },
    ],
    stats: {
      totalSent: 412,
      delivered: 398,
      opened: 267,
      replied: 52,
      avgOpenRate: 67.1,
      avgReplyRate: 13.1,
    },
    createdAt: '2024-10-20T08:00:00Z',
    lastRun: '2024-12-05T08:00:00Z',
    nextRun: null,
  },
  {
    id: 'wf_5',
    name: 'Enterprise Outreach',
    description: 'High-value enterprise targeting with personalized messaging',
    status: 'active',
    icon: '🏢',
    color: '#8b5cf6',
    n8nWebhookUrl: 'https://your-n8n-instance.com/webhook/enterprise',
    triggers: {
      schedule: '0 11 * * 2-4', // 11 AM Tue-Thu
      maxPerDay: 5,
      timezone: 'America/Los_Angeles',
    },
    steps: [
      { name: 'Company Research', type: 'trigger', status: 'completed' },
      { name: 'AI Deep Analysis', type: 'process', status: 'completed' },
      { name: 'Executive Match', type: 'process', status: 'completed' },
      { name: 'Premium Template', type: 'process', status: 'active' },
      { name: 'Approval Queue', type: 'approval', status: 'pending' },
      { name: 'Send Email', type: 'action', status: 'pending' },
    ],
    stats: {
      totalSent: 89,
      delivered: 87,
      opened: 71,
      replied: 28,
      avgOpenRate: 81.6,
      avgReplyRate: 32.2,
    },
    createdAt: '2024-11-15T11:00:00Z',
    lastRun: '2024-12-10T11:00:00Z',
    nextRun: '2024-12-11T11:00:00Z',
  },
];

export const workflowStatuses = {
  active: { label: 'Active', color: '#10b981', bgColor: '#ecfdf5' },
  paused: { label: 'Paused', color: '#f59e0b', bgColor: '#fffbeb' },
  draft: { label: 'Draft', color: '#6b7280', bgColor: '#f3f4f6' },
  error: { label: 'Error', color: '#ef4444', bgColor: '#fef2f2' },
};

export const n8nConfig = {
  baseUrl: 'https://your-n8n-instance.com',
  apiKey: 'n8n_api_key_placeholder',
  webhookPrefix: '/webhook',
  connected: false,
  lastSync: null,
};

// Helper to get workflow by ID
export function getWorkflowById(id) {
  return workflows.find(w => w.id === id);
}

// Helper to get workflow stats summary
export function getWorkflowStats() {
  return workflows.reduce((acc, wf) => ({
    totalSent: acc.totalSent + wf.stats.totalSent,
    delivered: acc.delivered + wf.stats.delivered,
    opened: acc.opened + wf.stats.opened,
    replied: acc.replied + wf.stats.replied,
  }), { totalSent: 0, delivered: 0, opened: 0, replied: 0 });
}

export default workflows;
