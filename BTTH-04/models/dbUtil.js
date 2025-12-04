import fs from 'fs/promises';
import path from 'path';

const dbFilePath = path.join(process.cwd(), 'assets', 'data.json');

const readData = async () => {
    const jsonData = await fs.readFile(dbFilePath);
    return JSON.parse(jsonData);
};

const writeData = async (data) => {
    await fs.writeFile(dbFilePath, JSON.stringify(data, null, 2));
};

export { readData, writeData };