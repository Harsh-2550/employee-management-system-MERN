import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Recreate __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, '../logs/users.json');

export function writeUser(user) {
    try {
        // Create logs folder if it doesn't exist
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // Read existing users
        let users = [];
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            users = data ? JSON.parse(data) : [];
        }

        // Add new user
        users.push({ ...user, createdAt: new Date().toISOString() });

        // Write updated users
        fs.writeFileSync(filePath, JSON.stringify(users, null, 4), 'utf8');

        return true;
    } catch (error) {
        console.error('Error writing user:', error.message);
        return false;
    }
}
