import { PredictionResult, AnalyticsSummary, ModelMetrics, SampleEmail } from '../types';

const API_BASE = '';

export async function analyzeEmail(payload: {
  subject: string;
  body: string;
  senderEmail?: string;
}): Promise<PredictionResult> {
  const response = await fetch(`${API_BASE}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ message: 'Server error' }));
    throw new Error(err.message || 'Failed to analyze email');
  }

  return await response.json();
}

export async function getAnalytics(): Promise<AnalyticsSummary> {
  const response = await fetch(`${API_BASE}/api/analytics`);
  if (!response.ok) {
    throw new Error('Failed to load analytics data');
  }
  return await response.json();
}

export async function getPredictionHistory(): Promise<PredictionResult[]> {
  const response = await fetch(`${API_BASE}/api/history`);
  if (!response.ok) {
    throw new Error('Failed to load prediction history');
  }
  return await response.json();
}

export async function deleteHistoryItem(id: string): Promise<boolean> {
  const response = await fetch(`${API_BASE}/api/history/${id}`, { method: 'DELETE' });
  return response.ok;
}

export async function clearHistory(): Promise<boolean> {
  const response = await fetch(`${API_BASE}/api/history/clear`, { method: 'POST' });
  return response.ok;
}

export async function getModelInfo(): Promise<{
  modelName: string;
  architecture: string;
  version: string;
  metrics: ModelMetrics;
}> {
  const response = await fetch(`${API_BASE}/api/model-info`);
  if (!response.ok) {
    throw new Error('Failed to load model information');
  }
  return await response.json();
}

export async function getSampleEmails(): Promise<SampleEmail[]> {
  const response = await fetch(`${API_BASE}/api/sample-emails`);
  if (!response.ok) {
    throw new Error('Failed to load sample emails');
  }
  return await response.json();
}
