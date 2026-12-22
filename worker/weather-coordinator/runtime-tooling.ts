import { convertV4MiniflareOptions, Miniflare, type V4MiniflareOptions } from 'miniflare';

// Keep the fixture's worker bindings and module layout while using Miniflare 5.
export function createWorkerTestRuntime(options: V4MiniflareOptions) {
  return new Miniflare(convertV4MiniflareOptions(options));
}
