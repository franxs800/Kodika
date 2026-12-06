import { handleApi } from '../server.mjs';

export default async function handler(req, res) {
  const url = new URL(req.url, 'https://kodika.invalid');
  try {
    await handleApi(req, res, url);
  } catch (error) {
    console.error('Kodika API error:', error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'Ошибка API. Проверьте подключение базы данных Turso в настройках Vercel.' }));
    }
  }
}
