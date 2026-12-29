import express from 'express';
import { summarizeDocument, translateDocument, chatWithDocumentAI } from '../services/geminiService.js';

const router = express.Router();

// 1. AI Summarizer
router.post('/summarize', async (req, res, next) => {
  try {
    const { title, text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text content is required' });
    const summary = await summarizeDocument(title || 'Document', text);
    res.json({ success: true, data: summary });
  } catch (err) {
    next(err);
  }
});

// 2. Translate PDF
router.post('/translate', async (req, res, next) => {
  try {
    const { text, targetLanguage } = req.body;
    if (!text || !targetLanguage) {
      return res.status(400).json({ error: 'Text and targetLanguage are required' });
    }
    const translation = await translateDocument(text, targetLanguage);
    res.json({ success: true, translation });
  } catch (err) {
    next(err);
  }
});

// 3. Chat with Document
router.post('/chat', async (req, res, next) => {
  try {
    const { title, text, question } = req.body;
    if (!text || !question) {
      return res.status(400).json({ error: 'Document text and user question are required' });
    }
    const response = await chatWithDocumentAI(title || 'Document', text, question);
    res.json({ success: true, data: response });
  } catch (err) {
    next(err);
  }
});

export default router;
