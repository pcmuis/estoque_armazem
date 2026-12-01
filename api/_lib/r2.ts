import { S3Client } from '@aws-sdk/client-s3';

export function getR2Client(maxAttempts = 3) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  if (!accountId || !/^[a-f0-9]{32}$/i.test(accountId) || !accessKeyId || !secretAccessKey) {
    throw new Error('Configure CLOUDFLARE_ACCOUNT_ID (ou R2_ACCOUNT_ID) e as credenciais R2 no Vercel.');
  }
  return new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    maxAttempts,
    requestHandler: {
      connectionTimeout: 10_000,
      requestTimeout: 30_000,
      httpsAgent: { keepAlive: false, minVersion: 'TLSv1.2' }
    },
    credentials: { accessKeyId, secretAccessKey }
  });
}

export function getR2Bucket() {
  const bucket = process.env.R2_BUCKET;
  if (!bucket) throw new Error('Configure R2_BUCKET no ambiente de produção do Vercel.');
  return bucket;
}

export function getR2PublicUrl(key: string) {
  const baseUrl = process.env.R2_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error('Configure R2_PUBLIC_BASE_URL no ambiente de produção do Vercel.');
  const url = new URL(baseUrl);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('R2_PUBLIC_BASE_URL precisa ser uma URL HTTPS sem query ou fragmento.');
  }
  const encodedKey = key.split('/').map(encodeURIComponent).join('/');
  return `${url.toString().replace(/\/+$/, '')}/${encodedKey}`;
}

export function isValidR2ObjectKey(key: string) {
  return /^items\/[A-Za-z0-9_-]{1,128}\/[0-9a-f-]{36}\.webp$/i.test(key);
}
