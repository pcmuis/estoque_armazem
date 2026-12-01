import type { IncomingMessage, ServerResponse } from 'node:http';

export type VercelRequestLike = IncomingMessage & {
  body?: unknown;
};

export type VercelResponseLike = ServerResponse & {
  status(code: number): VercelResponseLike;
  json(body: unknown): VercelResponseLike;
};
