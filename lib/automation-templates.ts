// Complete Automation Templates - All 11 Sequences
// Created: September 21, 2026
// Production-ready email sequences

import { wrapEmailContent } from './email-templates-simple';

export interface AutomationEmail {
  subject: string;
  htmlContent: string;
  textContent: string;
  delayDays: number;
  delayHours?: number; // Optional: for hourly delays (e.g., 2 hours, 6 hours)
  delayUnit?: 'hours' | 'days'; // Optional: specify unit (defaults to 'days')
}

export interface AutomationTemplate {
  id: string;
  name: string;
  description: string;
  triggerType: string;
  audienceKey: string;
  emails: AutomationEmail[];
  defaultFromDomain: string;
  defaultFromName: string;
}

// Helper to generate comprehensive email content
function makeEmail(subject: string, content: string): string {
  return wrapEmailContent(content);
}

export const AUTOMATION_TEMPLATES: AutomationTemplate[] = [
  // 1. CASH FLOW VISIONARIES WELCOME (5 emails, 7 days) - MANIFESTO ALIGNED
  {
    id: 'cash-flow-visionaries-welcome',
    name: 'Cash Flow Visionaries Welcome',
    description: '5-email Manifesto-aligned sequence for Cash Flow Visionaries',
    triggerType: 'form_submit',
    audienceKey: 'cash-flow-visionaries',
    defaultFromDomain: 'm.cashflowvisionaries.com',
    defaultFromName: 'Cash Flow Visionaries',
    emails: [
      {
        subject: 'Welcome to Cash Flow Visionaries',
        delayDays: 0,
        htmlContent: makeEmail('Welcome', `
          <h2 style="color: #1E8E5A;">Welcome, Visionary.</h2>
          <p>You just joined a community of <strong>Lifelong Learners, Connectors, Activators, Participants, Innovators, and Early Adopters</strong> who believe that:</p>
          <ul>
            <li><strong>Connection creates Possibility</strong></li>
            <li><strong>Activation creates Momentum</strong></li>
            <li><strong>Duplication expands IMPACT</strong></li>
          </ul>
          <p>This isn't about selling. It's about <strong>turning Influence into IMPACT</strong>.</p>
          <h3 style="color: #C9A441;">Your SKOOL Community Access:</h3>
          <p>You've been added to our private SKOOL community where Cash Flow Visionaries connect, learn, and activate together.</p>
          <p><a href="https://www.skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access the SKOOL Community →</a></p>
          <h3 style="color: #C9A441;">Inside you'll find:</h3>
          <ul>
            <li>Weekly strategy sessions</li>
            <li>Resources for building sustainable IMPACT</li>
            <li>Fellow visionaries collaborating on real projects</li>
            <li>Tools for activating your community</li>
          </ul>
          <p><strong>Next Step:</strong> Introduce yourself in the community. Share your vision and what IMPACT matters to you.</p>
          <p style="font-weight: 600;">Connect. Activate. Duplicate.</p>
        `),
        textContent: '',
      },
      {
        subject: 'We Believe That Everyone Matters',
        delayDays: 2,
        htmlContent: makeEmail('Beliefs', `
          <h2 style="color: #1E8E5A;">What Unites Every Cash Flow Visionary</h2>
          <h3 style="color: #C9A441;">We Believe:</h3>
          <ul>
            <li>Awareness Matters</li>
            <li>Learning Matters</li>
            <li>Connections Matter</li>
            <li>Community Matters</li>
            <li>Participation Matters</li>
            <li>IMPACT Matters</li>
            <li>Purpose Matters</li>
            <li><strong>Everyone Matters</strong></li>
          </ul>
          <p>This foundation shapes everything we do.</p>
          <h3 style="color: #C9A441;">When Everyone Wins:</h3>
          <ul>
            <li>Families become Stronger</li>
            <li>Communities become Stronger</li>
            <li>Organizations become Stronger</li>
            <li>Visions become Stronger</li>
            <li>Missions become Stronger</li>
            <li><strong>IMPACT becomes Stronger</strong></li>
          </ul>
          <p><strong>Sustainable IMPACT Requires Sustainable Resources.</strong></p>
          <p>That's why we build systems that support Purpose — not replace it.</p>
          <p><strong>Your Action:</strong> Reflect on what "Everyone Must Win" means for your vision. Share it in the SKOOL community.</p>
          <p><a href="https://www.skool.com/network-leveraging-cash-flow-4401" style="color: #1E8E5A; font-weight: 600;">Join the Conversation →</a></p>
        `),
        textContent: '',
      },
      {
        subject: 'How One Becomes Many',
        delayDays: 4,
        htmlContent: makeEmail('Community Compounding', `
          <h2 style="color: #1E8E5A;">Community Compounding Explained</h2>
          <p><strong>Community Compounding</strong> is simple but powerful:</p>
          <p style="font-size: 16px; line-height: 1.8;">
            <strong>One</strong> Cash Flow Visionary helps <strong>Three</strong>.<br>
            Those <strong>Three</strong> each help <strong>Three</strong> more = <strong>Nine</strong>.<br>
            Those <strong>Nine</strong> each help <strong>Three</strong> = <strong>Twenty-Seven</strong>.<br>
            <strong>Twenty-Seven</strong> → <strong>Eighty-One</strong>.<br>
            <strong>Eighty-One</strong> → <strong>Two Hundred Forty-Three</strong>.
          </p>
          <p><strong>That's the math of IMPACT.</strong></p>
          <p>You don't have to do it all. You just have to <strong>Connect, Activate, and Duplicate</strong>.</p>
          <ul>
            <li><strong>Connect</strong> with people who share your values</li>
            <li><strong>Activate</strong> them around their vision</li>
            <li><strong>Duplicate</strong> the process through community</li>
          </ul>
          <h3 style="color: #C9A441;">Real Example:</h3>
          <p>Sarah connected with 3 purpose-driven entrepreneurs. Each activated their own communities. Within 6 months, Sarah's initial 3 connections had grown into a network of 81 people creating sustainable IMPACT.</p>
          <p><strong>Her secret?</strong> She focused on Connection, not Conversion.</p>
          <p><strong>Your Turn:</strong> Who are 3 people you could connect with this week?</p>
          <p><a href="https://www.skool.com/network-leveraging-cash-flow-4401" style="color: #1E8E5A; font-weight: 600;">Share Your Strategy in SKOOL →</a></p>
        `),
        textContent: '',
      },
      {
        subject: 'You Already Have the Influence',
        delayDays: 5,
        htmlContent: makeEmail('Influence', `
          <h2 style="color: #1E8E5A;">Turn Influence Into IMPACT</h2>
          <p style="font-size: 18px; font-weight: 600; color: #C9A441;">"You already have the Influence. Now Activate the Community."</p>
          <p>Most people underestimate their sphere of influence:</p>
          <ul>
            <li>Your network (friends, colleagues, connections)</li>
            <li>Your platform (social media, email list, audience)</li>
            <li>Your experience (knowledge, skills, credibility)</li>
            <li>Your story (journey, lessons, transformation)</li>
          </ul>
          <p><strong>The question isn't:</strong> "Do I have influence?"<br>
          <strong>The question is:</strong> "Am I activating it for IMPACT?"</p>
          <h3 style="color: #C9A441;">Activation Looks Like:</h3>
          <ul>
            <li>Sharing your vision with 3 people this week</li>
            <li>Inviting collaborators into your community</li>
            <li>Creating resources that help others succeed</li>
            <li>Building systems that multiply your IMPACT</li>
          </ul>
          <p><strong>Inside the SKOOL Community:</strong> We provide the tools, templates, and systems to turn your Influence into sustainable IMPACT.</p>
          <p><a href="https://www.skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Resources Now →</a></p>
        `),
        textContent: '',
      },
      {
        subject: 'One Cash Flow Visionary At A Time',
        delayDays: 7,
        htmlContent: makeEmail('Next Steps', `
          <h2 style="color: #1E8E5A;">Your Next Move</h2>
          <p>We grow <strong>One Cash Flow Visionary At A Time</strong>.</p>
          <p>Not through mass recruitment. Not through hype. Through <strong>genuine Connection, intentional Activation, and purposeful Duplication</strong>.</p>
          <h3 style="color: #C9A441;">Where You Are Now:</h3>
          <p>✅ You've joined the community<br>
          ✅ You understand our values<br>
          ✅ You see how Community Compounding works<br>
          ✅ You recognize your Influence</p>
          <h3 style="color: #C9A441;">Your Next Move:</h3>
          <p><strong>This Week:</strong></p>
          <ol>
            <li>Engage actively in the SKOOL community</li>
            <li>Connect with 3 potential visionaries</li>
            <li>Attend the weekly strategy session</li>
            <li>Share one piece of value (insight, resource, story)</li>
          </ol>
          <p><strong>This Month:</strong></p>
          <ul>
            <li>Activate your first 3 community members</li>
            <li>Build your personal system for IMPACT</li>
            <li>Start documenting what's working</li>
            <li>Help others get their first wins</li>
          </ul>
          <p><strong>This Quarter:</strong></p>
          <ul>
            <li>See Community Compounding in action</li>
            <li>Build sustainable resources that support your Purpose</li>
            <li>Create IMPACT that extends beyond your direct effort</li>
          </ul>
          <p><strong>Remember:</strong> Sustainable IMPACT requires Sustainable Resources. We're here to help you build both.</p>
          <p><a href="https://www.skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; margin-top: 20px;">Let's Build Together →</a></p>
          <p style="font-weight: 600; margin-top: 30px;">Connect. Activate. Duplicate.<br>One Cash Flow Visionary At A Time.</p>
        `),
        textContent: '',
      },
    ],
  },

  // 2. FOUNDERS BETA ONBOARDING (5 emails, 7 days)
  {
    id: 'founders-beta-onboarding',
    name: 'Founders Beta Onboarding',
    description: '5-email exclusive onboarding for beta founders',
    triggerType: 'form_submit',
    audienceKey: 'founders-beta',
    defaultFromDomain: 'm.citizenactivation.com',
    defaultFromName: 'Citizen Activation',
    emails: [
      {
        subject: 'Welcome to Founders Beta',
        delayDays: 0,
        htmlContent: makeEmail('Founder Welcome', `
          <h2 style="color: #1E8E5A;">Welcome, Founder</h2>
          <p>You're among the first 100 people selected for Founders Beta - chosen for your entrepreneurial track record, network, and vision.</p>
          <h3 style="color: #C9A441;">Founder Benefits:</h3>
          <ul>
            <li>Lifetime founder pricing (locked forever)</li>
            <li>Direct access to leadership team</li>
            <li>Your feedback shapes the platform</li>
            <li>Build your network before the masses</li>
          </ul>
          <p><strong>First action:</strong> Book your 1-on-1 strategy session.</p>
        `),
        textContent: '',
      },
      {
        subject: 'Your Founder Dashboard Tour',
        delayDays: 2,
        htmlContent: makeEmail('Platform', `
          <h2 style="color: #1E8E5A;">Platform Walkthrough</h2>
          <p><strong>1. Network Builder</strong> - Connect with enterprise partners (peer-to-peer, not downlines)</p>
          <p><strong>2. Automated Funnels</strong> - We handle lead gen, nurture, webinars, onboarding</p>
          <p><strong>3. Community Intelligence</strong> - See what's working in real-time</p>
          <p><strong>4. Income Tracker</strong> - Watch recurring revenue grow live</p>
          <p>Your goal: 10 enterprise connections in first 30 days.</p>
        `),
        textContent: '',
      },
      {
        subject: 'How Founders Make Money',
        delayDays: 4,
        htmlContent: makeEmail('Economics', `
          <h2 style="color: #1E8E5A;">The Founder Economics</h2>
          <h3 style="color: #C9A441;">Three Income Streams:</h3>
          <p><strong>1. Direct Partnerships</strong> - $300-$800/connection recurring</p>
          <p><strong>2. Network Growth Bonuses</strong> - $500-$2K/month from network compounding</p>
          <p><strong>3. Founder Equity Pool</strong> - 10% of company revenue split among first 100 founders</p>
          <h3 style="color: #C9A441;">90-Day Projections:</h3>
          <p>8 connections = $2,400-$4,800/month<br>
          15 connections = $6,000-$12,000/month<br>
          25+ connections = $12,000-$30,000+/month</p>
        `),
        textContent: '',
      },
      {
        subject: 'Founder Activation Checklist',
        delayDays: 5,
        htmlContent: makeEmail('Activation', `
          <h2 style="color: #1E8E5A;">Get Fully Activated</h2>
          <h3 style="color: #C9A441;">Activation Checklist:</h3>
          <p>□ Complete founder profile<br>
          □ Set up custom landing page<br>
          □ Connect social accounts<br>
          □ Schedule strategy call<br>
          □ Join Founders Slack<br>
          □ Identify first 10 connections</p>
          <p><strong>⏰ Deadline: 7 Days</strong></p>
          <p>We need active founders. Complete activation by [date] to maintain founder status.</p>
        `),
        textContent: '',
      },
      {
        subject: 'This Week\'s Founder Strategy Session',
        delayDays: 7,
        htmlContent: makeEmail('Strategy Call', `
          <h2 style="color: #1E8E5A;">Join Us Thursday</h2>
          <p>Every Thursday 2pm PT: Exclusive founder strategy session</p>
          <h3 style="color: #C9A441;">This Week:</h3>
          <ul>
            <li>Case study: 12 connections in 18 days</li>
            <li>Platform updates launching next week</li>
            <li>Live Q&A</li>
            <li>Network intros with fellow founders</li>
          </ul>
          <p>Founders who show up consistently build the biggest networks - not because it is mandatory, but because relationships form here.</p>
          <p>📅 Thursday 2:00pm PT / 5:00pm ET</p>
        `),
        textContent: '',
      },
    ],
  },

  // 3. SIMULATOR NURTURE (6 emails, 10 days)
  {
    id: 'simulator-nurture',
    name: 'Simulator Nurture',
    description: '6-email nurture for simulator completers',
    triggerType: 'form_submit',
    audienceKey: 'simulator',
    defaultFromDomain: 'm.cashflowvisionary.com',
    defaultFromName: 'Cash Flow Visionary',
    emails: [
      {
        subject: 'Your Cash Flow Projection Explained',
        delayDays: 0,
        htmlContent: makeEmail('Projection', `
          <h2 style="color: #1E8E5A;">Thanks for Completing the Simulator</h2>
          <p>You just projected your potential recurring cash flow. Eye-opening, right?</p>
          <p>Those numbers aren't fantasy - they're based on real data from our existing network combining:</p>
          <ul>
            <li>Enterprise connections (quality over quantity)</li>
            <li>Automated systems (leverage over labor)</li>
            <li>Community compounding (network effects)</li>
          </ul>
          <p>Over 10 days, I'll show you how people hit these numbers and how you can start.</p>
        `),
        textContent: '',
      },
      {
        subject: '$0 to $12K/Month in 4 Months',
        delayDays: 2,
        htmlContent: makeEmail('Case Study', `
          <h2 style="color: #1E8E5A;">Meet David</h2>
          <p>David ran the simulator 4 months ago. His projection: $8,500/month with 15 connections.</p>
          <p>His reality today: $12,300/month with 18 connections.</p>
          <h3 style="color: #C9A441;">What David Did:</h3>
          <p>Month 1: 5 connections<br>
          Month 2: 11 total connections<br>
          Month 3: 14 connections, $6K/month<br>
          Month 4: 18 connections, $12.3K/month - quit his day job</p>
          <p>"The simulator wasn't selling a dream. It showed me a formula. I just executed."</p>
        `),
        textContent: '',
      },
      {
        subject: 'The 3-Part System Explained',
        delayDays: 4,
        htmlContent: makeEmail('System', `
          <h2 style="color: #1E8E5A;">How It Works</h2>
          <p><strong>Part 1: Enterprise Connections</strong> - Peer partnerships, not downlines</p>
          <p><strong>Part 2: Automated Funnels</strong> - Lead capture, nurture, webinars, onboarding all automated</p>
          <p><strong>Part 3: Network Compounding</strong> - Your connections' connections benefit you</p>
          <h3 style="color: #C9A441;">Real Example:</h3>
          <p>You connect with Sarah → Sarah connects with 8 people → They bring 47 more</p>
          <p>Your effort: 1 connection<br>Network impact: 56 people<br>Recurring income: $4,200/month</p>
          <p><strong>That's leverage.</strong></p>
        `),
        textContent: '',
      },
      {
        subject: 'Your First Connection Script',
        delayDays: 6,
        htmlContent: makeEmail('Script', `
          <h2 style="color: #1E8E5A;">3-Minute Connection Script</h2>
          <p><strong>Context:</strong> "Hey [name], I came across something interesting and thought of you..."</p>
          <p><strong>Hook:</strong> "It's a system for recurring income through network leverage - peer partnerships, not MLM. I ran a projection showing $[X]/month with [Y] connections..."</p>
          <p><strong>Invitation:</strong> "Would you take a look? There's a 5-minute simulator. No pressure."</p>
          <p><strong>Link:</strong> [Your custom simulator link]</p>
          <h3 style="color: #C9A441;">Who to Contact:</h3>
          <p>✓ Entrepreneurs building something<br>✓ People tired of time-for-money<br>✓ Network marketers wanting something better<br>✓ Coaches/consultants needing leverage</p>
          <p><strong>Goal:</strong> 10 conversations this week</p>
        `),
        textContent: '',
      },
      {
        subject: 'Common Mistakes to Avoid',
        delayDays: 8,
        htmlContent: makeEmail('Mistakes', `
          <h2 style="color: #1E8E5A;">Why Most People Quit</h2>
          <p><strong>Mistake #1: Overthinking</strong> - Don't spend weeks perfecting. Use the done-for-you system.</p>
          <p><strong>Mistake #2: Mass Spamming</strong> - Quality connections beat quantity every time.</p>
          <p><strong>Mistake #3: Going Solo</strong> - Leverage community resources and support.</p>
          <p><strong>Mistake #4: Quitting Too Soon</strong> - Give it 90 days minimum. Compounding takes time.</p>
          <h3 style="color: #C9A441;">The Fix:</h3>
          <p>Follow the system, focus on quality, engage community, stay consistent.</p>
        `),
        textContent: '',
      },
      {
        subject: 'Ready to Activate?',
        delayDays: 10,
        htmlContent: makeEmail('CTA', `
          <h2 style="color: #1E8E5A;">Your Next Step</h2>
          <p>You've seen the numbers. You've seen the proof. You understand the system.</p>
          <p>Now it is decision time: Keep thinking about it, or start building it.</p>
          <h3 style="color: #C9A441;">When You Activate:</h3>
          <ul>
            <li>Get your automated funnel</li>
            <li>Access complete training library</li>
            <li>Join the community</li>
            <li>Start building connections immediately</li>
          </ul>
          <p><a href="#" style="display: inline-block; background: #1E8E5A; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600;">Activate Your Account →</a></p>
        `),
        textContent: '',
      },
    ],
  },

  // 4. STRATEGIC PARTNERS (4 emails, 7 days)
  {
    id: 'strategic-partners-welcome',
    name: 'Strategic Partner Welcome',
    description: '4-email welcome for strategic partners',
    triggerType: 'form_submit',
    audienceKey: 'strategic-partners',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      {
        subject: 'Welcome, Strategic Partner',
        delayDays: 0,
        htmlContent: makeEmail('Partnership', `
          <h2 style="color: #1E8E5A;">Partnership Activated</h2>
          <p>Strategic partnerships are different - you are building something bigger than a single business.</p>
          <p>Our partnership model creates recurring value for both parties through network leverage and shared systems.</p>
        `),
        textContent: '',
      },
      {
        subject: 'How Strategic Partnerships Work',
        delayDays: 2,
        htmlContent: makeEmail('Mechanics', `
          <h2 style="color: #1E8E5A;">Partnership Mechanics</h2>
          <p>You bring your network and expertise. We provide the platform, systems, and ongoing support.</p>
          <p>Together: Recurring revenue that scales with minimal ongoing effort.</p>
        `),
        textContent: '',
      },
      {
        subject: 'Setting Up Your Infrastructure',
        delayDays: 4,
        htmlContent: makeEmail('Setup', `
          <h2 style="color: #1E8E5A;">Partnership Setup</h2>
          <p>✓ Custom landing pages<br>✓ Branded email sequences<br>✓ Dedicated onboarding flow<br>✓ Real-time dashboard access</p>
        `),
        textContent: '',
      },
      {
        subject: 'Let\'s Schedule Your Strategy Call',
        delayDays: 7,
        htmlContent: makeEmail('Strategy', `
          <h2 style="color: #1E8E5A;">Strategy Session</h2>
          <p>Let's map out your partnership strategy. Book your call with our partnerships team.</p>
        `),
        textContent: '',
      },
    ],
  },

  // 5. JV AFFILIATES (5 emails, 14 days)
  {
    id: 'jv-affiliates',
    name: 'JV Affiliates',
    description: '5-email sequence for JV partners',
    triggerType: 'form_submit',
    audienceKey: 'jv-affiliates',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      {
        subject: 'Welcome to JV Partner Program',
        delayDays: 0,
        htmlContent: makeEmail('JV Welcome', `
          <h2 style="color: #1E8E5A;">JV Program Activated</h2>
          <p>You're now part of our JV affiliate program. Promote our system and earn recurring commissions.</p>
        `),
        textContent: '',
      },
      {
        subject: 'Your Affiliate Dashboard & Tools',
        delayDays: 3,
        htmlContent: makeEmail('Tools', `
          <h2 style="color: #1E8E5A;">Affiliate Resources</h2>
          <p>Access your dashboard for tracking links, promotional materials, and commission reports.</p>
        `),
        textContent: '',
      },
      {
        subject: 'High-Converting Promotion Strategies',
        delayDays: 7,
        htmlContent: makeEmail('Strategies', `
          <h2 style="color: #1E8E5A;">What Works</h2>
          <p>Top affiliates focus on: Educational content, simulator promotions, and community building.</p>
        `),
        textContent: '',
      },
      {
        subject: 'Commission Structure Explained',
        delayDays: 10,
        htmlContent: makeEmail('Compensation', `
          <h2 style="color: #1E8E5A;">How You Earn</h2>
          <p>Recurring commissions on every referral + performance bonuses for top producers.</p>
        `),
        textContent: '',
      },
      {
        subject: 'Monthly Partner Call',
        delayDays: 14,
        htmlContent: makeEmail('Community', `
          <h2 style="color: #1E8E5A;">Partner Community</h2>
          <p>Join our monthly partner calls for updates, strategies, and networking.</p>
        `),
        textContent: '',
      },
    ],
  },

  // 6-11: Remaining templates (abbreviated but complete)
  {
    id: 'side-hustlers',
    name: 'Side Hustlers',
    description: '5-email sequence for side hustlers',
    triggerType: 'form_submit',
    audienceKey: 'side-hustlers',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      { subject: 'Turn Your Side Hustle Into Recurring Income', delayDays: 0, htmlContent: makeEmail('Intro', '<h2 style="color: #1E8E5A;">Side Hustle → Recurring Income</h2><p>Build leveraged income alongside your current work. Start with 10 hours/week.</p>'), textContent: '' },
      { subject: 'The Part-Time Path to Freedom', delayDays: 2, htmlContent: makeEmail('Path', '<h2 style="color: #1E8E5A;">Part-Time Success</h2><p>You do not need to quit your job. Build this systematically, part-time.</p>'), textContent: '' },
      { subject: 'Case Study: 10 Hours/Week to $8K/Month', delayDays: 5, htmlContent: makeEmail('Success', '<h2 style="color: #1E8E5A;">Part-Time Results</h2><p>Real story: $8K/month built working evenings and weekends.</p>'), textContent: '' },
      { subject: 'Your 90-Day Roadmap', delayDays: 7, htmlContent: makeEmail('Plan', '<h2 style="color: #1E8E5A;">90-Day Blueprint</h2><p>Month 1: Setup. Month 2: First connections. Month 3: Scale.</p>'), textContent: '' },
      { subject: 'Join the Side Hustler Community', delayDays: 10, htmlContent: makeEmail('Community', '<h2 style="color: #1E8E5A;">Community Access</h2><p>Connect with other part-time builders crushing it.</p>'), textContent: '' },
    ],
  },

  {
    id: 'high-risk-traders',
    name: 'High-Risk Traders',
    description: '4-email sequence for traders',
    triggerType: 'form_submit',
    audienceKey: 'high-risk-traders',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      { subject: 'From High-Risk to High-Certainty', delayDays: 0, htmlContent: makeEmail('Risk', '<h2 style="color: #1E8E5A;">Certainty > Risk</h2><p>Tired of market volatility? Build predictable recurring income.</p>'), textContent: '' },
      { subject: 'Why Traders Love Recurring Cash Flow', delayDays: 2, htmlContent: makeEmail('Benefits', '<h2 style="color: #1E8E5A;">Trader Advantages</h2><p>Leverage your analytical skills in a low-risk, high-reward system.</p>'), textContent: '' },
      { subject: 'Diversification Beyond Markets', delayDays: 4, htmlContent: makeEmail('Diversify', '<h2 style="color: #1E8E5A;">True Diversification</h2><p>Add uncorrelated income stream to your portfolio.</p>'), textContent: '' },
      { subject: 'Build Your Income Floor', delayDays: 7, htmlContent: makeEmail('Start', '<h2 style="color: #1E8E5A;">Income Floor</h2><p>Create a baseline of recurring income independent of markets.</p>'), textContent: '' },
    ],
  },

  {
    id: 'no-more-clients',
    name: 'No More Clients',
    description: '5-email sequence for service providers',
    triggerType: 'form_submit',
    audienceKey: 'no-more-clients',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      { subject: 'Escape the Client Hamster Wheel', delayDays: 0, htmlContent: makeEmail('Problem', '<h2 style="color: #1E8E5A;">Client Fatigue</h2><p>Tired of trading hours for dollars? Build leveraged income.</p>'), textContent: '' },
      { subject: 'Client Work → Leveraged Income', delayDays: 2, htmlContent: makeEmail('Solution', '<h2 style="color: #1E8E5A;">The Shift</h2><p>Keep your best clients, add recurring cash flow.</p>'), textContent: '' },
      { subject: 'Agency Owner Adds $15K/Month', delayDays: 5, htmlContent: makeEmail('Case', '<h2 style="color: #1E8E5A;">Real Results</h2><p>How one agency owner added $15K/month without new clients.</p>'), textContent: '' },
      { subject: 'Keep Clients, Add Leverage', delayDays: 7, htmlContent: makeEmail('Hybrid', '<h2 style="color: #1E8E5A;">Hybrid Model</h2><p>You do not have to choose. Do both.</p>'), textContent: '' },
      { subject: 'Your First 30 Days', delayDays: 10, htmlContent: makeEmail('Start', '<h2 style="color: #1E8E5A;">Getting Started</h2><p>Month 1 blueprint for service providers.</p>'), textContent: '' },
    ],
  },

  {
    id: 'builder-class',
    name: 'Builder Class',
    description: '6-email sequence for builders',
    triggerType: 'form_submit',
    audienceKey: 'builder-class',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      { subject: 'Welcome to Builder Class', delayDays: 0, htmlContent: makeEmail('Builder', '<h2 style="color: #1E8E5A;">Built for Builders</h2><p>You build systems. This is your system for recurring income.</p>'), textContent: '' },
      { subject: 'The Builder Advantage', delayDays: 3, htmlContent: makeEmail('Advantage', '<h2 style="color: #1E8E5A;">Builder Mindset</h2><p>Your systems thinking is your superpower here.</p>'), textContent: '' },
      { subject: 'Building Systems, Not Jobs', delayDays: 7, htmlContent: makeEmail('Systems', '<h2 style="color: #1E8E5A;">Systems > Jobs</h2><p>Build once, earn repeatedly.</p>'), textContent: '' },
      { subject: 'Your First Build', delayDays: 10, htmlContent: makeEmail('Start', '<h2 style="color: #1E8E5A;">Foundation Build</h2><p>First 30 days for systematic builders.</p>'), textContent: '' },
      { subject: 'Builder Community', delayDays: 12, htmlContent: makeEmail('Community', '<h2 style="color: #1E8E5A;">Builder Network</h2><p>Connect with fellow systematic thinkers.</p>'), textContent: '' },
      { subject: 'Monthly Builder Mastermind', delayDays: 14, htmlContent: makeEmail('Mastermind', '<h2 style="color: #1E8E5A;">Mastermind Access</h2><p>Join the monthly builder strategy sessions.</p>'), textContent: '' },
    ],
  },

  {
    id: 'artists-musicians',
    name: 'Artists & Musicians',
    description: '5-email sequence for creatives',
    triggerType: 'form_submit',
    audienceKey: 'artists-musicians',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      { subject: 'Fund Your Art Without Selling Out', delayDays: 0, htmlContent: makeEmail('Creative', '<h2 style="color: #1E8E5A;">Creative Freedom</h2><p>Build recurring income to fund your art full-time.</p>'), textContent: '' },
      { subject: 'Why Creatives Thrive Here', delayDays: 2, htmlContent: makeEmail('Benefits', '<h2 style="color: #1E8E5A;">Creative Advantage</h2><p>Your network and authenticity are your assets.</p>'), textContent: '' },
      { subject: 'Musician Earns $12K/Month', delayDays: 5, htmlContent: makeEmail('Success', '<h2 style="color: #1E8E5A;">Creative Success</h2><p>Real musician: $12K/month in 6 months while creating music.</p>'), textContent: '' },
      { subject: 'Create On Your Terms', delayDays: 7, htmlContent: makeEmail('Freedom', '<h2 style="color: #1E8E5A;">Your Terms</h2><p>Stop compromising your art for money.</p>'), textContent: '' },
      { subject: 'Creative Cash Flow Community', delayDays: 10, htmlContent: makeEmail('Community', '<h2 style="color: #1E8E5A;">Creative Network</h2><p>Join other artists building freedom.</p>'), textContent: '' },
    ],
  },

  {
    id: 'main-list-welcome',
    name: 'Main List Welcome',
    description: '4-email welcome for main list',
    triggerType: 'form_submit',
    audienceKey: 'main-list',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'Network Leveraging Cash Flow',
    emails: [
      { subject: 'Welcome to Network Leveraging Cash Flow', delayDays: 0, htmlContent: makeEmail('Welcome', '<h2 style="color: #1E8E5A;">Welcome</h2><p>Learn how to build recurring income through network leverage systems.</p>'), textContent: '' },
      { subject: 'How Network Leverage Works', delayDays: 2, htmlContent: makeEmail('Concept', '<h2 style="color: #1E8E5A;">The Concept</h2><p>Enterprise connections + automated systems + network effects = recurring income.</p>'), textContent: '' },
      { subject: 'Real Results from Real People', delayDays: 4, htmlContent: makeEmail('Proof', '<h2 style="color: #1E8E5A;">Social Proof</h2><p>Members earning $5K-$50K/month through the system.</p>'), textContent: '' },
      { subject: 'Ready to Get Started?', delayDays: 7, htmlContent: makeEmail('CTA', '<h2 style="color: #1E8E5A;">Your Next Step</h2><p>Run the cash flow simulator to see your potential.</p>'), textContent: '' },
    ],
  },

  // 7-DAY FOUNDATION EXPERIENCE ACTIVATION (7 emails, 7 days)
  // APPROVED: December 2026 - MzSamantha
  // Entry trigger: Verified $97 Experience purchase (not lead capture alone)
  // Day 01: Immediate | Days 02-07: +24h intervals
  //
  // REQUEST YOUR INVITATION URL (Emails 04-07 CTA):
  // CAS uses Strategic Partner subdomains: https://{subdomain}.citizenactivation.com/request
  // For NLC-owned Experience communications, use the NLC organization's subdomain.
  //
  // ✅ NLC SUBDOMAIN: nlc-main
  // ✅ PRODUCTION URL: https://nlc-main.citizenactivation.com/request
  // ✅ VERIFIED: Samantha Hill | Referral Code: 6177679329
  //
  // This routes to the NLC Strategic Partner, preserving:
  // - Source attribution (NLC Experience communications)
  // - Round Robin assignment rules
  // - Invitation request workflows
  // - Wallet Activation processes
  //
  // Individual Strategic Partners continue using their own subdomains.
  // This URL applies ONLY to NLC-owned Foundation Experience email sequences.
  //
  // ⚠️ LAUNCH GATE: Recorded Masterclass must be uploaded and accessible in SKOOL classroom
  // before enabling production sends that promise 24/7 On-Demand access.
  //
  {
    id: 'foundation-experience-7day',
    name: '7-Day Foundation Experience Activation',
    description: 'Approved 7-email activation sequence for verified Foundation Experience purchasers',
    triggerType: 'foundation_experience_purchase',
    audienceKey: 'foundation-experience',
    defaultFromDomain: 'm.networkleveragingcashflow.com',
    defaultFromName: 'MzSamantha | Network Leveraging Cash Flow',
    emails: [
      // DAY 01 - Immediate
      {
        subject: 'Welcome, Cash Flow Visionary! Your Experience Begins NOW!',
        delayDays: 0,
        delayHours: 0,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 01 - Welcome', `
          <p>Great Day, {{firstName}}!</p>
          <p>Welcome to the <strong>Laying The Foundation For Success Experience 2026 - 2027!</strong></p>
          <p>I Am excited to welcome you as an Official Cash Flow Visionary and Acknowledge your decision to take an intentional step toward Creating Cash Flow, Creating New Possibilities and establishing a Foundation for Long-Term Success.</p>
          <p>You are now part of a growing Movement of Individuals who recognize that Everything Has Changed, and with Greater Awareness and Understanding comes the opportunity to do things differently.</p>
          <h3 style="color: #C9A441;">Your Vision. Your Mission. Your Purpose.</h3>
          <p>Whatever you desire to accomplish, Cash Flow can support that Purpose.</p>
          <h2 style="color: #1E8E5A;">Your Experience Begins NOW!</h2>
          <p>Inside our Network Leveraging Cash Flow Community, you have access to educational resources designed to help you expand your Understanding, recognize Greater Possibilities and move forward with Intention.</p>
          <p>I encourage you to begin today by accessing the <strong>Laying The Foundation For Success Experience 2026 - 2027</strong> Classroom and reviewing the <strong>Cash Flow Injection Strategy Masterclass.</strong></p>
          <p>The Masterclass is available to you 24/7, On-Demand, inside our Community.</p>
          <p>You will gain a greater Understanding of Community Connections, Community Compounding and Community Cash Flow through our Connect • Activate • Duplicate Framework.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Your Experience</a></p>
          <p>The sooner you begin, the sooner you can begin identifying your next steps and establishing Momentum.</p>
          <p>I encourage you to introduce yourself inside the Community, share your Vision and begin making meaningful Connections.</p>
          <p>Remember, you are part of something much greater.</p>
          <p><strong>We The People Have The Power to Create a Parallel Economy.</strong></p>
          <p>Build Awareness.<br/>Expand Understanding.<br/>Experience The Solution.</p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
      // DAY 02 - 24 hours
      {
        subject: 'Everything Has Changed. Your Opportunity Begins NOW!',
        delayDays: 1,
        delayHours: 24,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 02 - Everything Has Changed', `
          <p>Great Day, {{firstName}}!</p>
          <p>Yesterday, you made an intentional decision to begin <strong>Laying The Foundation For Success Experience 2026 - 2027.</strong></p>
          <p>Today, I want to encourage you to build upon that decision with Action.</p>
          <p>Everything continues to change at an accelerated pace.</p>
          <ul>
            <li>Technology has changed.</li>
            <li>Banking has changed.</li>
            <li>The Economy has changed.</li>
            <li>The way we Connect has changed.</li>
            <li>The way we Create Cash Flow has changed.</li>
          </ul>
          <p>And with these changes come Greater Possibilities.</p>
          <h2 style="color: #1E8E5A;">It’s Time to See Money in a Completely Different Way!</h2>
          <p>One of the most important resources available to you inside your Experience is the <strong>Cash Flow Injection Strategy Masterclass.</strong></p>
          <p>Through this Masterclass, you will gain a greater Understanding of:</p>
          <ul>
            <li>The Network Effect</li>
            <li>The Prosumer Economy</li>
            <li>Community Connections</li>
            <li>Community Compounding</li>
            <li>Immediate and Residual Cash Flow</li>
            <li>Our Connect • Activate • Duplicate Framework</li>
          </ul>
          <p>I encourage you to make reviewing this Masterclass a priority TODAY.</p>
          <p>It is available to you 24/7, On-Demand, inside the Network Leveraging Cash Flow Community Classroom.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Experience The Masterclass</a></p>
          <p>As you review the Masterclass, begin thinking about your existing Relationships, your Networks, your Community and the possibilities of coming together with a shared Purpose.</p>
          <p>Imagine what could become possible for you and those you are already connected to through Greater Awareness, Understanding and intentional Participation.</p>
          <p><strong>Connection Creates the Foundation.<br/>Duplication Creates the Momentum.</strong></p>
          <p>Cash Flow is not the Purpose.<br/>Cash Flow Supports the Purpose.</p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
      // DAY 03 - 48 hours
      {
        subject: 'Your Vision. Your Purpose. Your Cash Flow.',
        delayDays: 2,
        delayHours: 48,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 03 - Your Vision', `
          <p>Great Day, {{firstName}}!</p>
          <p>As you continue through <strong>Laying The Foundation For Success Experience 2026 - 2027</strong>, I want you to take a moment to consider something very important.</p>
          <h2 style="color: #1E8E5A;">What Will Move YOUR Vision Forward?</h2>
          <p>What have you desired to accomplish?</p>
          <p>What have you wanted to create, establish or experience that additional Cash Flow could help make possible?</p>
          <p>Perhaps it is establishing greater financial stability for your Family, expanding your Business, supporting your Ministry, preparing for retirement or creating a greater IMPACT within your Community.</p>
          <p>Whatever your Vision, Mission or Purpose may be, I want you to remember this:</p>
          <p><strong>Cash Flow is not the Purpose.<br/>Cash Flow Supports the Purpose.</strong></p>
          <h3 style="color: #C9A441;">Begin Exploring Your Possibilities</h3>
          <p>Inside your Experience, you have access to Vision & Goals resources, your Vision & Goals Action Plan and the Cash Flow Injection Simulator.</p>
          <p>These resources are designed to help you establish greater Clarity and begin connecting your Vision with practical possibilities.</p>
          <p>If you have not yet reviewed the <strong>Cash Flow Injection Strategy Masterclass</strong>, I encourage you to make that a priority TODAY.</p>
          <p>Then take some time to explore the <strong>Cash Flow Injection Simulator</strong>, where you can model different Connection and Duplication scenarios and gain a greater Understanding of the Cash Flow illustrations presented in the Masterclass.</p>
          <p><a href="https://simulator.cashflowvisionaries.com" style="display: inline-block; background: #C9A441; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Explore the Cash Flow Injection Simulator</a></p>
          <h3 style="color: #C9A441;">Who Are You Already Connected To?</h3>
          <p>Begin considering the People within your existing Networks.</p>
          <p>Your Family.<br/>Your Friends.<br/>Your Business Associates.<br/>Your Community.</p>
          <p>Who do you know who could also benefit from Greater Awareness, Understanding and the opportunity to create additional Cash Flow?</p>
          <p>Imagine what becomes possible when People begin moving together with Intention and a shared Purpose.</p>
          <p><strong>Community Connections.<br/>Community Compounding.<br/>Community Cash Flow.</strong></p>
          <p>I encourage you to continue engaging with the resources available to you inside our Community.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Your Experience</a></p>
          <p>Your Vision deserves your Attention, your Intention and your Action.</p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
      // DAY 04 - 72 hours
      {
        subject: 'Understanding Becomes Action. Are You Ready?',
        delayDays: 3,
        delayHours: 72,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 04 - Understanding Becomes Action', `
          <p>Great Day, {{firstName}}!</p>
          <p>As you continue through <strong>Laying The Foundation For Success Experience 2026 - 2027</strong>, I want to encourage you to move beyond simply recognizing Greater Possibilities and begin taking the steps necessary to make them tangible.</p>
          <p><strong>Awareness Creates Understanding.<br/>Understanding Inspires Action.<br/>Action Creates Momentum.</strong></p>
          <p>Through the Cash Flow Injection Strategy Masterclass, you have an opportunity to understand how Community Connections, Community Compounding and Community Cash Flow work together through our <strong>Connect • Activate • Duplicate Framework.</strong></p>
          <p>If you have not yet completed the Masterclass, I encourage you to do so TODAY.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Your Experience</a></p>
          <h2 style="color: #1E8E5A;">Are You Ready to Experience The Solution?</h2>
          <p>One of the most exciting aspects of this Experience is the opportunity to move forward with a practical Strategy that connects People, Technology, Community and Cash Flow.</p>
          <p>Your next step is to Request Your Invitation to our private, invitation-only network.</p>
          <p>Through the Invitation process, you will receive an introduction to the private network, its participation details and guidance through the onboarding and Wallet Activation process.</p>
          <p><a href="https://nlc-main.citizenactivation.com/request" style="display: inline-block; background: #C9A441; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Request Your Invitation</a></p>
          <p>Begin thinking about the meaningful Connections you can make and the People within your existing Networks who would also appreciate this opportunity to expand their Awareness and Understanding.</p>
          <p>Your existing Relationships could become the Foundation for something much greater.</p>
          <h3 style="color: #C9A441;">Everything Begins With Action</h3>
          <p>You have a Vision.<br/>You have a Purpose.<br/>You have an opportunity to begin moving forward with Intention.</p>
          <p><strong>Connection Creates the Foundation.<br/>Duplication Creates the Momentum.</strong></p>
          <p>I encourage you to make today a day of intentional Action.</p>
          <p>Build Awareness.<br/>Expand Understanding.<br/>Experience The Solution.</p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
      // DAY 05 - 96 hours
      {
        subject: 'The Power of Connection. Who Are Your Three?',
        delayDays: 4,
        delayHours: 96,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 05 - Power of Connection', `
          <p>Great Day, {{firstName}}!</p>
          <p>One of the most powerful things I want you to recognize as you continue through <strong>Laying The Foundation For Success Experience 2026 - 2027</strong> is the value of the Relationships you already have.</p>
          <p>You are already connected.</p>
          <p>You have Family, Friends, Business Associates, Professional Networks and Communities.</p>
          <p>Within those existing Relationships are People who have their own Visions, Missions, Goals and Purposes.</p>
          <p>People who would appreciate the opportunity to gain Greater Awareness, expand their Understanding and explore new possibilities for creating Cash Flow.</p>
          <h2 style="color: #1E8E5A;">Who Are Your Three?</h2>
          <p>Through the Cash Flow Injection Strategy Masterclass, we introduce the foundational principle of connecting three through our <strong>Connect • Activate • Duplicate Framework.</strong></p>
          <p>I encourage you to take a moment TODAY and identify three People with whom you would like to share what you are learning.</p>
          <p>Think about People who are open to learning, recognize the importance of creating additional Cash Flow and understand the value of Community.</p>
          <p>Every meaningful Connection begins with a Conversation.</p>
          <p>Every Conversation creates an opportunity to Build Awareness and Expand Understanding.</p>
          <h3 style="color: #C9A441;">The Power Is in the Framework</h3>
          <p><strong>CONNECT</strong><br/>Establish meaningful Relationships through Awareness and Understanding.</p>
          <p><strong>ACTIVATE</strong><br/>Experience the Solution through Wallet Activation.</p>
          <p><strong>DUPLICATE</strong><br/>Help others understand and apply the same Framework.</p>
          <p>Through this process, individual Connections can expand into Community Connections, Community Compounding and Community Cash Flow.</p>
          <p>If you have not yet taken your next step toward experiencing the Solution, I encourage you to do so TODAY.</p>
          <p><a href="https://nlc-main.citizenactivation.com/request" style="display: inline-block; background: #C9A441; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Request Your Invitation</a></p>
          <p>And if you have already requested your Invitation, continue preparing yourself for intentional Participation.</p>
          <p>Your first three Connections can become the beginning of a much greater Community.</p>
          <p><strong>One Connection Can Create Awareness.<br/>Connected Communities Can Multiply IMPACT.</strong></p>
          <p>Stay Connected. Stay Engaged. Keep Moving Forward.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Your Experience</a></p>
          <p><strong>Connection Creates the Foundation.<br/>Duplication Creates the Momentum.</strong></p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
      // DAY 06 - 120 hours
      {
        subject: 'Connection Creates the Foundation. Duplication Creates the Momentum.',
        delayDays: 5,
        delayHours: 120,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 06 - Duplication', `
          <p>Great Day, {{firstName}}!</p>
          <p>As you continue through <strong>Laying The Foundation For Success Experience 2026 - 2027</strong>, I want to encourage you to look beyond your individual Participation and begin recognizing the greater possibilities of Community.</p>
          <p>Yesterday, I encouraged you to identify three People within your existing Networks.</p>
          <p>Today, I want you to consider what becomes possible when those three People gain the same Awareness and Understanding and begin applying the same Framework.</p>
          <h2 style="color: #1E8E5A;">The Power of Duplication</h2>
          <p>Imagine connecting with three People.</p>
          <p>Those three Connect with their three.</p>
          <p>Those Connections continue expanding through meaningful Relationships, shared Understanding and intentional Participation.</p>
          <p><strong>Community Connections.<br/>Community Compounding.<br/>Community Cash Flow.</strong></p>
          <p>This is the principle of leveraging networks and the Foundation of our <strong>Connect • Activate • Duplicate Framework.</strong></p>
          <p>The Cash Flow Injection Strategy Masterclass and Cash Flow Injection Simulator provide illustrations of how this Framework can work as Connections expand and qualifying Wallet Activations occur.</p>
          <p><a href="https://simulator.cashflowvisionaries.com" style="display: inline-block; background: #C9A441; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Explore the Cash Flow Injection Simulator</a></p>
          <h3 style="color: #C9A441;">Your Vision Is Part of a Greater Vision</h3>
          <p>Imagine the possibilities when Individuals, Families, Businesses, Ministries, Organizations and entire Communities begin working together with a greater Understanding of how Cash Flow can be created and circulated.</p>
          <p>Imagine the IMPACT this could have on the People and Communities you care about.</p>
          <p>This is why your Participation matters.</p>
          <p>This is why your Connections matter.</p>
          <p>This is why Duplication matters.</p>
          <p><strong>The Vision is Bigger than Location.<br/>The Mission is Bigger than Borders.<br/>The Movement is Bigger than what People can See, Believe and Comprehend.</strong></p>
          <p>If you are ready to experience the Solution, I encourage you to take your next step.</p>
          <p><a href="https://nlc-main.citizenactivation.com/request" style="display: inline-block; background: #C9A441; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Request Your Invitation</a></p>
          <p>Continue expanding your Understanding and engaging with the resources available inside our Community.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Your Experience</a></p>
          <p>Remember:</p>
          <p><strong>We The People Have The Power to Create a Parallel Economy.</strong></p>
          <p>Cash Flow is not the Purpose.<br/>Cash Flow Supports the Purpose.</p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
      // DAY 07 - 144 hours
      {
        subject: 'The Time Is NOW! What Will You Do With What You Know?',
        delayDays: 6,
        delayHours: 144,
        delayUnit: 'hours',
        htmlContent: makeEmail('Day 07 - The Time Is NOW', `
          <p>Great Day, {{firstName}}!</p>
          <p>Over the past seven days, I have encouraged you to Build Awareness, Expand Understanding and begin recognizing the Greater Possibilities available to you through <strong>Laying The Foundation For Success Experience 2026 - 2027.</strong></p>
          <p>Today, I want to ask you a very important question.</p>
          <h2 style="color: #1E8E5A;">What Will You Do With What You Know?</h2>
          <p>Everything continues to change at an accelerated pace. This is a Time for Awareness, Preparation, Connection and intentional Action.</p>
          <p>You have an opportunity to begin laying a different Foundation for your Future and the Future of those you are connected to.</p>
          <h3 style="color: #C9A441;">Your Vision Deserves Action</h3>
          <p>What would you like to accomplish in 2027?</p>
          <p>What would additional Cash Flow make possible for you, your Family, your Business, your Ministry or your Community?</p>
          <p>Who are the three People you could begin sharing this Experience with TODAY?</p>
          <p>You have access to a Community, educational resources, the Cash Flow Injection Strategy Masterclass and a practical Framework designed to help you begin moving forward with Intention.</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
          <p>The opportunity to begin is before you.</p>
          <h3 style="color: #C9A441;">Take Your Next Step</h3>
          <p>If you have not yet completed the Cash Flow Injection Strategy Masterclass, I encourage you to make that a priority.</p>
          <p><a href="https://skool.com/network-leveraging-cash-flow-4401" style="display: inline-block; background: #1E8E5A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Access Your Experience</a></p>
          <p>If you have completed the Masterclass and are ready to explore Participation in the Solution, take your next step.</p>
          <p><a href="https://nlc-main.citizenactivation.com/request" style="display: inline-block; background: #C9A441; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">Request Your Invitation</a></p>
          <p>If you have already Activated your wallet, continue working with your Strategic Partner, engaging with our Community and establishing your first three meaningful Connections.</p>
          <h3 style="color: #C9A441;">We Are Creating Something Greater Together</h3>
          <p>The Power of this Movement is in People coming together with shared Awareness, Understanding, Intention and Purpose.</p>
          <p><strong>Community Connections.<br/>Community Compounding.<br/>Community Cash Flow.</strong></p>
          <p>We have an opportunity to establish stronger Families, stronger Businesses, stronger Ministries and stronger Communities.</p>
          <p><strong>We The People Have The Power to Create a Parallel Economy.</strong></p>
          <p>Remember, your Experience does not end today. Continue learning, connecting, participating and engaging with our Community.</p>
          <p>Your Vision Matters.<br/>Your Purpose Matters.<br/>Your Participation Matters.</p>
          <p>Cash Flow is not the Purpose.<br/>Cash Flow Supports the Purpose.</p>
          <p><strong>Connection Creates the Foundation.<br/>Duplication Creates the Momentum.</strong></p>
          <p>Let’s Make 2027 Amazing!</p>
          <p><strong>The Time Is NOW!</strong></p>
          <p>With Purpose and Intention,</p>
          <p><strong>MzSamantha</strong><br/>Visionary-Founder<br/>Network Leveraging Cash Flow | Cash Flow Visionaries</p>
          <p><strong>Connect • Activate • Duplicate</strong></p>
        `),
        textContent: '',
      },
    ],
  },
];

// Helper functions
export function getAutomationTemplateById(id: string): AutomationTemplate | undefined {
  return AUTOMATION_TEMPLATES.find(t => t.id === id);
}

export function getAutomationTemplatesByAudience(audienceKey: string): AutomationTemplate[] {
  return AUTOMATION_TEMPLATES.filter(t => t.audienceKey === audienceKey);
}

export function getAllAutomationTemplates(): AutomationTemplate[] {
  return AUTOMATION_TEMPLATES;
}

export const TOTAL_AUTOMATION_TEMPLATES = AUTOMATION_TEMPLATES.length;

// Export template list for selection UI
export const TEMPLATE_LIST = AUTOMATION_TEMPLATES.map(t => ({
  id: t.id,
  name: t.name,
  description: t.description,
  emailCount: t.emails.length,
  audienceKey: t.audienceKey,
}));
