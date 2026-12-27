// Vercel's build step: the finished game plus the credits screen. The credits are encrypted because the repository is public;
// the key is the project's CREDITS_KEY variable. Without it the game simply has no credits screen.
import fs from 'fs'; import crypto from 'crypto';
let h = fs.readFileSync('dist/index.html', 'utf8'); const key = process.env.CREDITS_KEY;
if (key && fs.existsSync('credits.enc')) { const b = fs.readFileSync('credits.enc'), d = crypto.createDecipheriv('aes-256-gcm', Buffer.from(key.trim(), 'hex'), b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28)); const part = Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'); h = h.split('<!--THANKS-->').join(part); console.log('credits added'); }
else console.log('no credits');
fs.mkdirSync('public', { recursive: true }); fs.writeFileSync('public/index.html', h);
