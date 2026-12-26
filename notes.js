exports.addNote = (notes, text) => {
  const clean = String(text ?? '').trim();
  return clean ? [...notes, { text: clean.slice(0, 500), at: new Date().toISOString() }] : notes;
};
