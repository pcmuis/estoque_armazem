export const geminiTextReserveModel = 'gemini-3.1-flash-lite';
export const geminiLivePrimaryModel = 'gemini-4-live';
export const geminiLiveReserveModel = 'gemini-3.8-live';

export function shouldFailOverGeminiStatus(status: number) {
  return status === 400 || status === 403 || status === 404 || status === 429 || status >= 500;
}

export function shouldFailOverGemini(error: unknown) {
  if (!error || typeof error !== 'object') return false;
  const status = 'status' in error ? Number(error.status) : null;
  if (status === null || !Number.isFinite(status)) return true;
  return shouldFailOverGeminiStatus(status);
}

export function textModelCandidates(primaryModel: string) {
  const primary = primaryModel.replace(/^models\//, '');
  return [...new Set([primary, geminiTextReserveModel])];
}
