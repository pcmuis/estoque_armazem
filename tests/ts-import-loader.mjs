import { existsSync } from 'node:fs';
import { dirname, resolve as resolvePath } from 'node:path';
import { fileURLToPath } from 'node:url';

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('.') && specifier.endsWith('.js') &&
      context.parentURL?.startsWith('file:')) {
    const tsSpecifier = `${specifier.slice(0, -3)}.ts`;
    const tsPath = resolvePath(dirname(fileURLToPath(context.parentURL)), tsSpecifier);
    if (existsSync(tsPath)) return nextResolve(tsSpecifier, context);
  }
  return nextResolve(specifier, context);
}
