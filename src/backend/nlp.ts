/**
 * NLP Preprocessing & Feature Extraction Engine
 */

// English Stopwords List
export const STOPWORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can\'t', 'cannot', 'could',
  'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down', 'during', 'each', 'few', 'for',
  'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d', 'he\'ll', 'he\'s',
  'her', 'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 'i\'m',
  'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s', 'me', 'more', 'most', 'mustn\'t',
  'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves',
  'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll', 'she\'s', 'should', 'shouldn\'t', 'so', 'some',
  'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'there\'s',
  'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 'this', 'those', 'through', 'to', 'too', 'under',
  'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d', 'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t', 'what',
  'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while', 'who', 'who\'s', 'whom', 'why', 'why\'s',
  'with', 'won\'t', 'would', 'wouldn\'t', 'you', 'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves'
]);

// Known Spam Signal Phrases / Words
export const SPAM_KEYWORDS = [
  'winner', 'lottery', 'claim', 'cash', 'prize', 'guaranteed', 'free', 'bitcoin', 'crypto',
  'urgent', 'suspended', 'immediately', 'verify', 'password', 'ssn', 'cvv', 'invoice',
  'overdue', 'legal action', 'viagra', 'cialis', 'prescription', 'earn', 'remote job',
  'transfer', 'million', 'inheritance', 'expired', 'giftcard', 'reward', 'click here',
  'unauthorized', 'compromised', 'investor', 'bank account', 'paypal', 'apple id'
];

export const LEGITIMATE_KEYWORDS = [
  'meeting', 'agenda', 'roadmap', 'sprint', 'pull request', 'review', 'receipt',
  'subscription', 'invoice paid', 'team', 'github', 'zoom', 'slack', 'google',
  'project', 'confirmation', 'shipped', 'tracking', 'enrollment', 'benefits', 'course'
];

export interface ProcessedDocument {
  rawSubject: string;
  rawBody: string;
  sender: string;
  cleanText: string;
  tokens: string[];
  ngrams: string[];
  linkCount: number;
  uppercaseRatio: number;
  suspiciousKeywords: string[];
  legitimateKeywords: string[];
}

/**
 * Clean & tokenize text string into normalized words and n-grams
 */
export function preprocessText(subject: string, body: string, sender: string = ''): ProcessedDocument {
  const combinedText = `${subject} ${body}`;
  
  // Link extraction regex
  const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+|http:\/\/[^\s]+|\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b)/gi;
  const links = combinedText.match(urlRegex) || [];
  const linkCount = links.length;

  // Uppercase ratio calculation
  const totalLetters = combinedText.replace(/[^a-zA-Z]/g, '').length;
  const uppercaseLetters = combinedText.replace(/[^A-Z]/g, '').length;
  const uppercaseRatio = totalLetters > 0 ? uppercaseLetters / totalLetters : 0;

  // Normalization
  const normalizedText = combinedText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Tokenization & Stopword Filtering
  const rawTokens = normalizedText.split(' ').filter(w => w.length > 1);
  const filteredTokens = rawTokens.filter(token => !STOPWORDS.has(token));

  // Extract Bigrams
  const bigrams: string[] = [];
  for (let i = 0; i < filteredTokens.length - 1; i++) {
    bigrams.push(`${filteredTokens[i]}_${filteredTokens[i + 1]}`);
  }

  const allNgrams = [...filteredTokens, ...bigrams];

  // Identify detected keyword signals
  const foundSpamKw = SPAM_KEYWORDS.filter(kw => normalizedText.includes(kw));
  const foundLegitKw = LEGITIMATE_KEYWORDS.filter(kw => normalizedText.includes(kw));

  return {
    rawSubject: subject,
    rawBody: body,
    sender,
    cleanText: normalizedText,
    tokens: filteredTokens,
    ngrams: allNgrams,
    linkCount,
    uppercaseRatio,
    suspiciousKeywords: foundSpamKw,
    legitimateKeywords: foundLegitKw
  };
}
