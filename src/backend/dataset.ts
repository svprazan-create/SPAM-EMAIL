/**
 * MailGuard Training Dataset
 * Curated spam and ham email samples for training TF-IDF + Naive Bayes Classifier
 */

export interface RawSample {
  subject: string;
  body: string;
  sender: string;
  label: 'SPAM' | 'LEGITIMATE';
}

export const TRAINING_CORPUS: RawSample[] = [
  // --- SPAM SAMPLES ---
  {
    label: 'SPAM',
    sender: 'prizes-winner99@claim-reward-now-x8.top',
    subject: 'URGENT: You won $500,000 in the International Email Lottery! Claim Now!',
    body: 'Congratulations Dear Lucky Winner! Your email address has been selected as a grand prize recipient of $500,000 USD in our annual international lottery draw. To claim your cash prize, click the secure link below immediately and verify your bank account details. Do not delay, offer expires in 24 hours!'
  },
  {
    label: 'SPAM',
    sender: 'security-alert@account-verify-auth-service.xyz',
    subject: 'SECURITY WARNING: Immediate Action Required - PayPal Account Suspended',
    body: 'Dear Valued Customer, We detected suspicious unauthorized access to your account from an unknown IP address. For your security, your account has been temporarily frozen. Click here to confirm your password and identity now: http://192.168.1.1/auth/login. Failure to verify within 12 hours will result in permanent account termination.'
  },
  {
    label: 'SPAM',
    sender: 'admin@crypto-double-btc.online',
    subject: 'Double your Bitcoin in 24 Hours! Guaranteed 200% Return on Crypto Investment',
    body: 'Exclusive opportunity for top investors! Send 0.05 BTC to our automated trading wallet and receive 0.1 BTC directly back in 24 hours. Guaranteed profits, zero risk, automated smart contract trading. Act fast before spots fill up!'
  },
  {
    label: 'SPAM',
    sender: 'billing@overdue-invoice-payment.click',
    subject: 'INVOICE #98234 OVERDUE - Immediate Payment Required or Legal Action',
    body: 'Attached is invoice #98234 for $4,850.00 which is past due by 14 days. Click here to download the payment portal file: invoice_details_exe.zip. If payment is not received immediately, we will initiate legal collections proceedings.'
  },
  {
    label: 'SPAM',
    sender: 'pharma-deals@discount-meds-express.shop',
    subject: 'Cheap Generic Medications! Buy Viagra, Cialis, Xanax online without prescription',
    body: 'Save up to 80% on brand name prescription drugs. Fast discreet worldwide shipping, no doctor prescription needed! 100% money back guarantee. Order now and get 20 free bonus pills.'
  },
  {
    label: 'SPAM',
    sender: 'hr@work-from-home-earn-fast.tech',
    subject: 'Earn $5,000/week working 2 hours a day from home! No experience required',
    body: 'Flexible remote job position available immediately. We pay $50 to $100 per hour for simple online task completion. No resume or interview needed. Click here to register your application fee now!'
  },
  {
    label: 'SPAM',
    sender: 'support@apple-id-verify-cloud.info',
    subject: 'Apple ID Alert: Your iCloud Storage has been compromised',
    body: 'Your Apple ID was used to sign in to iCloud on a new iPhone 14 in Moscow, Russia. If this was not you, reset your password instantly by clicking the link below to avoid losing your photos and backup data.'
  },
  {
    label: 'SPAM',
    sender: 'no-reply@bank-security-center-update.site',
    subject: 'Bank Notice: Verify your credit card information to restore online access',
    body: 'Notice from Security Dept: Your online banking account requires mandatory account validation due to updated compliance standards. Enter your SSN, card number, and CVV on our secure server now.'
  },
  {
    label: 'SPAM',
    sender: 'deals@best-unbeatable-discounts.top',
    subject: 'FINAL HOURS: 90% OFF Ray-Ban Sunglasses, Rolex Watches & Designer Bags',
    body: 'Blowout luxury clearance sale! Genuine Ray-Ban, Oakley, Rolex, and Gucci items at fraction of original price. Free express shipping on all orders over $25. Click to claim your promo code before stock runs out.'
  },
  {
    label: 'SPAM',
    sender: 'd.smith@wire-transfer-inheritance.co',
    subject: 'Confidential Business Proposal: $14.5 Million USD Funds Transfer',
    body: 'I am Barrister David Smith representing the estate of a deceased diplomat. We require a trustworthy foreign partner to assist in transferring $14.5 Million USD into a secure foreign account. You will receive 30% commission for your assistance.'
  },
  {
    label: 'SPAM',
    sender: 'alerts@subscription-expired-renew.online',
    subject: 'Your Netflix Membership Has Expired - Update Payment Method',
    body: 'We were unable to process your monthly subscription payment for Netflix Premium. To keep watching your favorite movies without interruption, please update your billing details here immediately.'
  },
  {
    label: 'SPAM',
    sender: 'notifications@claim-giftcard-amazon.store',
    subject: 'You have (1) pending Amazon $500 Gift Card waiting to be claimed!',
    body: 'Congratulations! You have been chosen to complete a short 1-minute survey and receive a $500 Amazon Digital Gift Card code. Click here now to claim your reward before it expires!'
  },

  // --- LEGITIMATE SAMPLES ---
  {
    label: 'LEGITIMATE',
    sender: 'sarah.jenkins@acme-corp.com',
    subject: 'Q3 Product Roadmap Review & Sprint Planning Meeting',
    body: 'Hi Team, Let us meet tomorrow at 10:00 AM EST to discuss the Q3 product roadmap priorities, design milestones, and engineering deliverables. I have attached the meeting agenda and slides for your review in Google Docs. Please let me know if you have any feedback beforehand.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'alex.dev@techcompany.io',
    subject: 'Code Review: PR #104 - Fixed User Authentication Middleware Bug',
    body: 'Hey team, I submitted PR #104 to fix the session token expiry bug in our API gateway. The unit tests are passing in CI. Please take a look when you get a chance today so we can deploy to staging.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'billing@github.com',
    subject: 'Your GitHub receipt for Team Plan subscription - August 2026',
    body: 'Thank you for your payment! Here is your official receipt for invoice #GH-902341. Your payment of $21.00 for GitHub Team Plan was successfully processed on August 1, 2026. You can view your payment details in your organization billing settings.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'no-reply@accounts.google.com',
    subject: 'Security alert: New sign-in from Chrome on macOS',
    body: 'Your Google Account was logged into from a new Chrome browser on macOS. Location: San Francisco, CA. Time: Aug 8, 2026. If this was you, no action is required. If you did not recognize this device, check your account activity.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'newsletter@techcrunch.com',
    subject: 'TechCrunch Daily: AI Startup Breakthroughs & Market Highlights',
    body: 'Good morning! In today\'s edition: Cloud computing trends, open source AI model developments, and VC funding updates across enterprise SaaS. Click here to read full articles on our portal. You received this email because you subscribed to TechCrunch Daily. To unsubscribe, click manage preferences.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'hr-notifications@workplace.com',
    subject: 'Annual Open Enrollment for Health Benefits Starts Next Week',
    body: 'Dear Employee, Open enrollment for company healthcare benefits and dental insurance for the upcoming fiscal year begins on Monday. Please review the updated benefit options booklet on the internal intranet portal.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'david.miller@university.edu',
    subject: 'Assignment Submission Confirmation: CS401 Machine Learning Final Project',
    body: 'Dear Professor, I have uploaded my final project report and GitHub repository link for CS401. The submission includes the model evaluation report and Jupyter notebook code. Thank you for a great semester.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'orders@amazon.com',
    subject: 'Your Amazon order #112-4092812 has shipped!',
    body: 'Good news! Your order containing "Ergonomic Wireless Keyboard" has shipped via UPS. Estimated delivery date: Monday, Aug 10. Track your package shipment online in your Amazon Account orders page.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'notifications@slack.com',
    subject: 'New mention in #engineering: "Can you review the design doc?"',
    body: 'Marcus mentioned you in #engineering channel: "@channel Hey everyone, please review the revised backend architecture design doc before our sync at 2 PM." View message in Slack.'
  },
  {
    label: 'LEGITIMATE',
    sender: 'service@zoom.us',
    subject: 'Invitation: Weekly Engineering Sync @ Mon Aug 10, 2:00 PM',
    body: 'You are invited to Zoom meeting: Weekly Engineering Sync. Time: Aug 10, 2026 02:00 PM Pacific Time. Join Zoom Meeting: https://us02web.zoom.us/j/8912349012. Meeting ID: 891 234 9012.'
  }
];
