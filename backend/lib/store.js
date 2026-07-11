import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL ? '/tmp/data' : path.join(__dirname, '..', 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

/** Ensure the data directory and messages file exist. */
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

/**
 * Append a contact message to the local JSON store.
 * @param {{ name: string, email: string, message: string }} entry
 * @returns {{ id: string, receivedAt: string }}
 */
export function saveMessage(entry) {
  ensureDataDir();

  const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
  const record = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    receivedAt: new Date().toISOString(),
    ...entry,
  };
  messages.push(record);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8');
  return { id: record.id, receivedAt: record.receivedAt };
}

/**
 * Return all stored messages (useful for an admin view later).
 */
export function getAllMessages() {
  ensureDataDir();
  return JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
}
