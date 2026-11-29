export function verifyResumePdf(bytes, { filename, pages }) {
  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') throw Error(`Not a PDF: ${filename}`);
  const count = bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  if (count !== pages) throw Error(`${filename}: expected ${pages} pages, got ${count}`);
  return count;
}
