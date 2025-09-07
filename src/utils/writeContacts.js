import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';

export const writeContacts = async (updatedContacts) => {
  try {
    const jsonData = JSON.stringify(updatedContacts, null, 2);
    await fs.writeFile(PATH_DB, jsonData, { encoding: 'utf-8' });
    return;
  } catch (err) {
    console.error('Помилка запису у файл:', err);
  }
};
