import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const contacts = await readContacts();
    if (contacts.length === 0) {
      console.log('Масив контактів порожній.');
      return;
    }
    contacts.pop()
    await writeContacts(contacts);
  } catch (err) {
    console.error('Помилка під час видалення контакту', err);
  }
};

removeLastContact();
