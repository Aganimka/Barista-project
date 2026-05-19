export interface JournalEntry {
  id: string;
  date: string;
  recipeName: string;
  coffeeWeight: number;
  waterWeight: number;
  rating: number;
  notes: string;
}

const STORAGE_KEY = 'brewmaster_journal';

export const getJournalEntries = (): JournalEntry[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveJournalEntry = (entry: JournalEntry) => {
  const entries = getJournalEntries();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...entries]));
};

export const deleteJournalEntry = (id: string) => {
  const entries = getJournalEntries();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.filter(e => e.id !== id)));
};
