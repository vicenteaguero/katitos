import type { SupabaseClient } from '@supabase/supabase-js';
import type { BucketName } from './buckets';

interface Options {
  upsert?: boolean;
  contentType?: string;
  cacheControl?: string;
}

// Both Expo and the PWA submit original bytes, including for thumbnails.
// The server checks them before writing to Storage as the signed-in user.
export async function uploadMedia(
  client: Pick<SupabaseClient, 'functions'>,
  bucket: BucketName | 'draw-photos',
  path: string,
  file: Blob | ArrayBuffer,
  options: Options = {}
) {
  const detected = 'type' in file ? file.type : '';
  const { error } = await client.functions.invoke('katitos-media', {
    timeout: 60000,
    headers: {
      'Content-Type':
        detected || options.contentType || 'application/octet-stream',
      'x-katitos-path': encodeURIComponent(path),
      'x-katitos-bucket': bucket,
      'x-katitos-cache': options.cacheControl ?? '3600',
      'x-katitos-upsert': String(options.upsert ?? false),
    },
    body: file,
  });
  if (!error) return;
  const status = Number(error.context?.status ?? 0);
  const message =
    status === 415
      ? 'Choose a file in a supported format.'
      : status === 413
        ? 'This file is too large.'
        : status === 403
          ? 'We couldn’t save this file here.'
          : 'Couldn’t upload this file. Please try again.';
  throw Object.assign(new Error(message), { status });
}
