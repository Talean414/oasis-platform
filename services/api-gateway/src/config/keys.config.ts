import * as fs from 'fs';

import * as path from 'path';

const KEYS_DIRECTORY =
  path.resolve(
    process.cwd(),
    '../../infrastructure/keys',
  );

export const ACCESS_PUBLIC_KEY =
  fs.readFileSync(
    path.join(
      KEYS_DIRECTORY,
      'access-public.pem',
    ),
    'utf8',
  );

export const REFRESH_PUBLIC_KEY =
  fs.readFileSync(
    path.join(
      KEYS_DIRECTORY,
      'refresh-public.pem',
    ),
    'utf8',
  );
