import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { classifierEngine } from './src/backend/classifier';
import { dataStore, SAMPLE_EMAILS } from './src/backend/store';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // CORS headers
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // --- API ENDPOINTS ---

  // Health check endpoint
  const healthHandler = (req: express.Request, res: express.Response) => {
    res.json({
      status: 'ok',
      service: 'MailGuard Spam Detection API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      modelStatus: 'active',
      vocabularySize: classifierEngine.getMetrics().vocabularySize
    });
  };
  app.get('/api/health', healthHandler);
  app.get('/health', healthHandler);

  // Prediction endpoint
  const predictHandler = (req: express.Request, res: express.Response) => {
    try {
      const { subject, body, senderEmail } = req.body;

      if (!subject && !body) {
        res.status(400).json({
          error: 'Validation Error',
          message: 'At least subject or body must be provided for spam analysis.'
        });
        return;
      }

      const result = classifierEngine.predict(subject || '', body || '', senderEmail || '');
      dataStore.addPrediction(result);

      res.json(result);
    } catch (err: any) {
      console.error('Error during prediction:', err);
      res.status(500).json({
        error: 'Prediction Error',
        message: err.message || 'An internal error occurred during ML classification.'
      });
    }
  };
  app.post('/api/predict', predictHandler);
  app.post('/predict', predictHandler);

  // Analytics endpoint
  const analyticsHandler = (req: express.Request, res: express.Response) => {
    res.json(dataStore.getAnalytics());
  };
  app.get('/api/analytics', analyticsHandler);
  app.get('/analytics', analyticsHandler);

  // History endpoints
  const historyHandler = (req: express.Request, res: express.Response) => {
    res.json(dataStore.getHistory());
  };
  app.get('/api/history', historyHandler);
  app.get('/history', historyHandler);

  app.delete('/api/history/:id', (req, res) => {
    const success = dataStore.deleteHistoryItem(req.params.id);
    if (success) {
      res.json({ success: true, message: 'Record deleted successfully' });
    } else {
      res.status(404).json({ error: 'Not Found', message: 'History record not found' });
    }
  });

  app.post('/api/history/clear', (req, res) => {
    dataStore.clearHistory();
    res.json({ success: true, message: 'All history records cleared' });
  });

  // Model Info endpoint
  const modelInfoHandler = (req: express.Request, res: express.Response) => {
    res.json({
      modelName: 'MailGuard Multinomial Naive Bayes + TF-IDF Vectorizer',
      architecture: 'NLP Feature Pipeline -> TF-IDF Vectorizer -> Log-Likelihood Classifier',
      version: 'v1.4-production',
      metrics: classifierEngine.getMetrics()
    });
  };
  app.get('/api/model-info', modelInfoHandler);
  app.get('/model-info', modelInfoHandler);

  // Sample Emails endpoint
  app.get('/api/sample-emails', (req, res) => {
    res.json(SAMPLE_EMAILS);
  });

  // --- VITE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[MailGuard API] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
