const express = require('express');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_LANGS = new Set(['ukr', 'ru', 'en', 'es', 'pl']);
const LANG_NAMES = {
  ukr: 'Ukrainian',
  ru: 'Russian',
  en: 'English',
  es: 'Spanish',
  pl: 'Polish'
};

const CANON_BOOK_NAMES = [
  'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy',
  'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
  '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra',
  'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs',
  'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations',
  'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos',
  'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk',
  'Zephaniah', 'Haggai', 'Zechariah', 'Malachi',
  'Matthew', 'Mark', 'Luke', 'John', 'Acts',
  'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
  'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy',
  '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James',
  '1 Peter', '2 Peter', '1 John', '2 John', '3 John',
  'Jude', 'Revelation'
];

const BOOK_NAME_TO_INDEX = (() => {
  const map = new Map();
  CANON_BOOK_NAMES.forEach((name, idx) => {
    map.set(name.toLowerCase(), idx);
  });
  const aliases = {
    'psalm': 18,
    'song of songs': 21,
    'canticles': 21,
    'acts of the apostles': 43,
    'revelations': 65,
    'apocalypse': 65,
    '1st samuel': 8,
    '2nd samuel': 9,
    '1st kings': 10,
    '2nd kings': 11,
    '1st chronicles': 12,
    '2nd chronicles': 13,
    '1st corinthians': 45,
    '2nd corinthians': 46,
    '1st thessalonians': 51,
    '2nd thessalonians': 52,
    '1st timothy': 53,
    '2nd timothy': 54,
    '1st peter': 59,
    '2nd peter': 60,
    '1st john': 61,
    '2nd john': 62,
    '3rd john': 63
  };
  for (const [k, v] of Object.entries(aliases)) {
    map.set(k, v);
  }
  return map;
})();

function resolveBookIndex(rawBook) {
  if (typeof rawBook === 'number' && Number.isInteger(rawBook) && rawBook >= 0 && rawBook <= 65) {
    return rawBook;
  }
  if (typeof rawBook !== 'string') return -1;
  const normalized = rawBook.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ');
  return BOOK_NAME_TO_INDEX.has(normalized) ? BOOK_NAME_TO_INDEX.get(normalized) : -1;
}

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    results: {
      type: 'array',
      description: 'Up to 15 most relevant Bible verse references.',
      items: {
        type: 'object',
        properties: {
          book: {
            type: 'string',
            description: 'Standard English Protestant Bible book name (e.g. "Genesis", "Psalms", "Matthew", "Mark", "Luke", "John", "1 John", "Revelation").'
          },
          ch: {
            type: 'integer',
            description: '1-based chapter number.'
          },
          v1: {
            type: 'integer',
            description: '1-based start verse.'
          },
          v2: {
            type: 'integer',
            description: 'Optional 1-based end verse (>= v1).'
          },
          words: {
            type: 'array',
            description: '1-3 short highlight words/stems in target Bible language.',
            items: { type: 'string' }
          }
        },
        required: ['book', 'ch', 'v1', 'words']
      }
    }
  },
  required: ['results']
};

let cachedClient = null;
let cachedKey = '';

function normalizeApiKey(raw) {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().replace(/^["']|["']$/g, '').trim();
  if (!cleaned) return '';
  if (/^(my_gemini_api_key|your_?api_?key|gemini_api_key|placeholder|undefined|null|none|changeme)$/i.test(cleaned)) {
    return '';
  }
  return cleaned;
}

function getGeminiClient() {
  const apiKey = normalizeApiKey(process.env.GEMINI_API_KEY);
  if (!apiKey) return null;
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' }
      }
    });
    cachedKey = apiKey;
  }
  return cachedClient;
}

function sanitizeResults(rawResults, allowedSet) {
  if (!Array.isArray(rawResults)) return [];
  const cleaned = [];
  const seen = new Set();

  for (const item of rawResults) {
    if (!item || typeof item !== 'object') continue;
    const bookIndex = resolveBookIndex(item.book !== undefined ? item.book : item.bookIndex);
    const chapter = Number(item.ch !== undefined ? item.ch : item.chapter);
    const verseStart = Number(item.v1 !== undefined ? item.v1 : item.verseStart);
    const rawEndValue = item.v2 !== undefined ? item.v2 : item.verseEnd;
    const rawEnd = rawEndValue !== undefined && rawEndValue !== null ? Number(rawEndValue) : verseStart;

    if (!Number.isInteger(bookIndex) || bookIndex < 0 || bookIndex > 65) continue;
    if (allowedSet && !allowedSet.has(bookIndex)) continue;
    if (!Number.isInteger(chapter) || chapter < 1 || chapter > 150) continue;
    if (!Number.isInteger(verseStart) || verseStart < 1 || verseStart > 200) continue;
    let verseEnd = Number.isInteger(rawEnd) && rawEnd >= verseStart ? rawEnd : verseStart;
    if (verseEnd - verseStart > 10) verseEnd = verseStart + 10;

    const dedupeKey = `${bookIndex}:${chapter}:${verseStart}-${verseEnd}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const rawWords = Array.isArray(item.words) ? item.words : item.highlightWords;
    const highlightWords = [];
    if (Array.isArray(rawWords)) {
      for (const w of rawWords) {
        if (typeof w !== 'string') continue;
        const trimmed = w.trim();
        if (trimmed.length >= 2 && trimmed.length <= 60) {
          highlightWords.push(trimmed);
          if (highlightWords.length >= 5) break;
        }
      }
    }

    cleaned.push({ bookIndex, chapter, verseStart, verseEnd, highlightWords });
    if (cleaned.length >= 18) break;
  }

  return cleaned;
}

app.use(express.json({ limit: '32kb' }));

app.post('/api/assistant', async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Invalid request body.', code: 'BAD_REQUEST' });
  }

  const rawQuery = typeof body.query === 'string' ? body.query.trim() : '';
  if (rawQuery.length < 2 || rawQuery.length > 500) {
    return res.status(400).json({ error: 'Query must be between 2 and 500 characters.', code: 'BAD_REQUEST' });
  }

  const lang = ALLOWED_LANGS.has(body.lang) ? body.lang : 'ukr';
  const langName = LANG_NAMES[lang] || 'Ukrainian';

  let allowedSet = null;
  if (Array.isArray(body.allowedBooks) && body.allowedBooks.length > 0 && body.allowedBooks.length < 66) {
    const validBooks = body.allowedBooks
      .map((n) => Number(n))
      .filter((n) => Number.isInteger(n) && n >= 0 && n <= 65);
    if (validBooks.length === 0) {
      return res.json({ results: [] });
    }
    allowedSet = new Set(validBooks);
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: 'AI assistant is not configured on this server.',
      code: 'NOT_CONFIGURED'
    });
  }

  const allowedNote = allowedSet
    ? `\nRestrict results strictly to these books: ${Array.from(allowedSet).sort((a, b) => a - b).map((idx) => CANON_BOOK_NAMES[idx]).join(', ')}.`
    : '';

  const systemInstruction = [
    'Find the 10-15 most relevant Bible verse references for the user query and return JSON matching the schema.',
    'Do not include commentary or verse text.',
    'Use standard English 66-book Protestant book names in "book" (e.g. "Genesis", "Psalms", "Matthew", "Mark", "Luke", "John", "1 John", "Revelation").',
    `In "words", give 1-3 short ${langName} words/stems present in each verse for highlighting. Return empty results if unrelated.`
  ].join('\n') + allowedNote;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input: rawQuery,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'minimal'
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: RESPONSE_SCHEMA
      },
      store: false
    });

    const rawText = typeof interaction.output_text === 'string' ? interaction.output_text.trim() : '';
    if (!rawText) {
      return res.status(502).json({ error: 'Empty response from assistant.', code: 'UPSTREAM_ERROR' });
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return res.status(502).json({ error: 'Invalid response format from assistant.', code: 'UPSTREAM_ERROR' });
    }

    const results = sanitizeResults(parsed && parsed.results, allowedSet);
    return res.json({ results });
  } catch (err) {
    const status = Number(err && (err.status || err.statusCode)) || 0;
    const rawBody = typeof (err && err.body) === 'string' ? err.body : '';
    const errMsg = err && err.message ? String(err.message) : '';
    const isInvalidKey =
      rawBody.includes('API_KEY_INVALID') ||
      errMsg.includes('API key not valid');
    if (isInvalidKey || status === 401 || status === 403) {
      console.warn('Assistant unavailable: Gemini API key is missing, invalid, or denied.');
      return res.status(503).json({
        error: 'AI assistant is unavailable: check GEMINI_API_KEY in server secrets.',
        code: isInvalidKey ? 'API_KEY_INVALID' : 'AUTH_ERROR'
      });
    }
    console.warn('Assistant upstream error:', status || 'unknown');
    if (status === 429) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please try again shortly.', code: 'RATE_LIMIT' });
    }
    if (status === 504 || status === 408) {
      return res.status(504).json({ error: 'Assistant request timed out.', code: 'TIMEOUT' });
    }
    return res.status(502).json({ error: 'Assistant request failed.', code: 'UPSTREAM_ERROR' });
  }
});

app.use(express.static(path.resolve(__dirname), {
  setHeaders(res, filePath) {
    if (filePath.endsWith('.webmanifest')) {
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
    } else if (filePath.endsWith('.html') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
      res.setHeader('Cache-Control', 'no-cache');
    } else if (filePath.endsWith('.json') || filePath.endsWith('.jpg') || filePath.endsWith('.png')) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }
  }
}));

app.get('/', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'reader.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
