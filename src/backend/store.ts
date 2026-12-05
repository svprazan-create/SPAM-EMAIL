/**
 * MailGuard History & Analytics Store
 * Persistent storage for email prediction history and analytics calculations
 */

import { PredictionResult, PredictionHistoryItem, AnalyticsSummary, SampleEmail } from '../types';
import { classifierEngine } from './classifier';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data_predictions.json');

// Pre-seeded Sample Emails for quick testing in UI
export const SAMPLE_EMAILS: SampleEmail[] = [
  {
    id: 'sample_1',
    title: 'Phishing: Account Suspended Alert',
    category: 'Spam / Phishing',
    subject: 'SECURITY WARNING: PayPal Account Suspended - Verify Identity Now',
    senderEmail: 'security-alert@account-verify-auth-service.xyz',
    body: 'Dear Valued Customer, We detected suspicious unauthorized access to your account from an unknown IP address. For your security, your account has been temporarily frozen. Click here to confirm your password and identity now: http://192.168.1.1/auth/login. Failure to verify within 12 hours will result in permanent account termination.',
    expectedResult: 'SPAM'
  },
  {
    id: 'sample_2',
    title: 'Phishing: Fake Overdue Invoice Attachment',
    category: 'Spam / Phishing',
    subject: 'INVOICE #98234 OVERDUE - Immediate Payment Required or Legal Action',
    senderEmail: 'billing@overdue-invoice-payment.click',
    body: 'Attached is invoice #98234 for $4,850.00 which is past due by 14 days. Click here to download the payment portal file: invoice_details_exe.zip. If payment is not received immediately, we will initiate legal collections proceedings.',
    expectedResult: 'SPAM'
  },
  {
    id: 'sample_3',
    title: 'Scam: Lottery & Cash Prize Winner',
    category: 'Urgent Scam',
    subject: 'URGENT: You won $500,000 in the International Email Lottery! Claim Now!',
    senderEmail: 'prizes-winner99@claim-reward-now-x8.top',
    body: 'Congratulations Dear Lucky Winner! Your email address has been selected as a grand prize recipient of $500,000 USD in our annual international lottery draw. To claim your cash prize, click the secure link below immediately and verify your bank account details. Do not delay, offer expires in 24 hours!',
    expectedResult: 'SPAM'
  },
  {
    id: 'sample_4',
    title: 'Workplace: Sprint Planning Meeting Invite',
    category: 'Legitimate Work',
    subject: 'Q3 Product Roadmap Review & Sprint Planning Meeting',
    senderEmail: 'sarah.jenkins@acme-corp.com',
    body: 'Hi Team, Let us meet tomorrow at 10:00 AM EST to discuss the Q3 product roadmap priorities, design milestones, and engineering deliverables. I have attached the meeting agenda and slides for your review in Google Docs. Please let me know if you have any feedback beforehand.',
    expectedResult: 'LEGITIMATE'
  },
  {
    id: 'sample_5',
    title: 'Tech Receipt: GitHub Subscription Invoice',
    category: 'Transactional',
    subject: 'Your GitHub receipt for Team Plan subscription - August 2026',
    senderEmail: 'billing@github.com',
    body: 'Thank you for your payment! Here is your official receipt for invoice #GH-902341. Your payment of $21.00 for GitHub Team Plan was successfully processed on August 1, 2026. You can view your payment details in your organization billing settings.',
    expectedResult: 'LEGITIMATE'
  },
  {
    id: 'sample_6',
    title: 'Security Alert: Legitimate Google Sign-in',
    category: 'Transactional',
    subject: 'Security alert: New sign-in from Chrome on macOS',
    senderEmail: 'no-reply@accounts.google.com',
    body: 'Your Google Account was logged into from a new Chrome browser on macOS. Location: San Francisco, CA. Time: Aug 8, 2026. If this was you, no action is required. If you did not recognize this device, check your account activity.',
    expectedResult: 'LEGITIMATE'
  }
];

class DataStore {
  private history: PredictionResult[] = [];

  constructor() {
    this.loadFromFile();
    if (this.history.length === 0) {
      this.seedInitialHistory();
    }
  }

  private loadFromFile() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        this.history = JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Failed to load predictions from file:', e);
      this.history = [];
    }
  }

  private saveToFile() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.history, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to save predictions to file:', e);
    }
  }

  private seedInitialHistory() {
    // Generate 12 realistic past predictions for initial analytics dashboard richness
    const seedData: { subject: string; body: string; sender: string; hoursAgo: number }[] = [
      {
        subject: 'URGENT: Verify your online banking credentials now',
        body: 'Your online banking profile requires immediate re-validation. Click here to confirm your details or risk permanent lock.',
        sender: 'alerts@online-bank-update-portal.xyz',
        hoursAgo: 1
      },
      {
        subject: 'Weekly Design System Sync & UI Component Review',
        body: 'Hey folks, quick reminder about our weekly UI sync today at 3 PM. We will review the dark mode tokens and accessible button components.',
        sender: 'michael.design@company.com',
        hoursAgo: 3
      },
      {
        subject: 'Congratulations! You have 1 unclaimed $100 Walmart e-gift card',
        body: 'Claim your $100 Walmart gift card code now by filling out our quick 2-minute shopper survey. Offer ends tonight!',
        sender: 'rewards@giftcard-claim-center.top',
        hoursAgo: 5
      },
      {
        subject: 'Pull Request #82 Merged: Optimized React Bundle Size',
        body: 'PR #82 was successfully merged into main by @johndoe. Production deployment triggered automatically.',
        sender: 'notifications@github.com',
        hoursAgo: 8
      },
      {
        subject: 'URGENT LEGAL NOTICE: Unpaid Tax Settlement Required',
        body: 'Our records indicate you owe $3,420 in back taxes. Pay immediately via cryptocurrency or face arrest warrant.',
        sender: 'notice@tax-settlement-dept.online',
        hoursAgo: 12
      },
      {
        subject: 'Invoice #INV-2026-088 for Web Hosting Services',
        body: 'Please find attached the monthly invoice for cloud infrastructure hosting. Total amount due: $149.00 on Aug 20, 2026.',
        sender: 'billing@cloudserver.io',
        hoursAgo: 16
      },
      {
        subject: 'Free Crypto Giveaway: 50,000 ETH distribution event!',
        body: 'Vitalik Buterin is giving away 50,000 Ethereum! Send 1 ETH to verify your wallet and receive 5 ETH back instantly.',
        sender: 'giveaway@eth-airdrop-event.click',
        hoursAgo: 24
      },
      {
        subject: 'Team Lunch & Tech Talk Next Tuesday',
        body: 'Join us in the main cafeteria next Tuesday at noon for tacos and a talk on WebAssembly performance optimization.',
        sender: 'events@company.com',
        hoursAgo: 28
      },
      {
        subject: 'Apple iCloud Backup Failure: Upgrade Storage for $1.00',
        body: 'Your photos and messages failed to sync to iCloud due to full storage. Click here to renew your 200GB plan now.',
        sender: 'support@icloud-storage-renew.store',
        hoursAgo: 36
      },
      {
        subject: 'Stripe Payment Confirmation: $49.00 Monthly SaaS Plan',
        body: 'Your payment to MailGuard Enterprise was successful. Transaction ID: ch_3M02xK2eZvKYLO2C1.',
        sender: 'receipts@stripe.com',
        hoursAgo: 42
      }
    ];

    seedData.forEach((item, idx) => {
      const pred = classifierEngine.predict(item.subject, item.body, item.sender);
      const timestamp = new Date(Date.now() - item.hoursAgo * 3600 * 1000).toISOString();
      pred.timestamp = timestamp;
      pred.id = `seed_${idx + 1}`;
      this.history.unshift(pred);
    });

    this.saveToFile();
  }

  public addPrediction(pred: PredictionResult) {
    this.history.unshift(pred);
    if (this.history.length > 500) {
      this.history = this.history.slice(0, 500); // Keep last 500 records
    }
    this.saveToFile();
  }

  public getHistory(): PredictionResult[] {
    return this.history;
  }

  public getHistoryItem(id: string): PredictionResult | undefined {
    return this.history.find(h => h.id === id);
  }

  public clearHistory() {
    this.history = [];
    this.saveToFile();
  }

  public deleteHistoryItem(id: string): boolean {
    const initialLen = this.history.length;
    this.history = this.history.filter(h => h.id !== id);
    if (this.history.length !== initialLen) {
      this.saveToFile();
      return true;
    }
    return false;
  }

  public getAnalytics(): AnalyticsSummary {
    const totalAnalyzed = this.history.length;
    let spamDetected = 0;
    let legitimateEmails = 0;
    let sumConfidence = 0;
    let highRiskCount = 0;
    let mediumRiskCount = 0;
    let lowRiskCount = 0;

    const keywordCounts = new Map<string, number>();

    // Activity over time grouped by date
    const dateMap = new Map<string, { spam: number; legitimate: number }>();

    // Confidence ranges
    const range90_100 = { range: '90% - 100%', count: 0 };
    const range80_89 = { range: '80% - 89%', count: 0 };
    const range70_79 = { range: '70% - 79%', count: 0 };
    const rangeUnder70 = { range: '< 70%', count: 0 };

    this.history.forEach(item => {
      if (item.prediction === 'SPAM') {
        spamDetected++;
      } else {
        legitimateEmails++;
      }

      sumConfidence += item.confidence;

      if (item.riskLevel === 'HIGH') highRiskCount++;
      else if (item.riskLevel === 'MEDIUM') mediumRiskCount++;
      else lowRiskCount++;

      // Range bucket
      if (item.confidence >= 90) range90_100.count++;
      else if (item.confidence >= 80) range80_89.count++;
      else if (item.confidence >= 70) range70_79.count++;
      else rangeUnder70.count++;

      // Keywords
      if (item.prediction === 'SPAM') {
        item.keywords.forEach(kw => {
          if (kw.category === 'spam') {
            keywordCounts.set(kw.word, (keywordCounts.get(kw.word) || 0) + 1);
          }
        });
      }

      // Date formatting YYYY-MM-DD or MMM DD
      const dateStr = item.timestamp.split('T')[0];
      const entry = dateMap.get(dateStr) || { spam: 0, legitimate: 0 };
      if (item.prediction === 'SPAM') {
        entry.spam++;
      } else {
        entry.legitimate++;
      }
      dateMap.set(dateStr, entry);
    });

    const spamRate = totalAnalyzed > 0 ? parseFloat(((spamDetected / totalAnalyzed) * 100).toFixed(1)) : 0;
    const avgConfidence = totalAnalyzed > 0 ? parseFloat((sumConfidence / totalAnalyzed).toFixed(1)) : 0;

    // Top Spam Keywords
    const topSpamKeywords = Array.from(keywordCounts.entries())
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    // Activity over time sorted by date
    const activityOverTime = Array.from(dateMap.entries())
      .map(([date, counts]) => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        spam: counts.spam,
        legitimate: counts.legitimate
      }))
      .slice(-10);

    return {
      totalAnalyzed,
      spamDetected,
      legitimateEmails,
      spamRate,
      avgConfidence,
      highRiskCount,
      mediumRiskCount,
      lowRiskCount,
      activityOverTime,
      confidenceDistribution: [range90_100, range80_89, range70_79, rangeUnder70],
      topSpamKeywords
    };
  }
}

export const dataStore = new DataStore();
