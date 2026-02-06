export function validateArticle(title: string, content: string): string[] {
  const errors: string[] = [];
  if (!title || title.trim().length === 0) {
    errors.push('タイトルは必須です');
  }
  if (!content || content.trim().length === 0) {
    errors.push('本文は必須です');
  }
  return errors;
}