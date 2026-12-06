/* Send legacy Vercel aliases to the public site and allow branch previews. */
(() => {
  const canonicalHost = 'ornek-ubt.vercel.app';
  const {hostname, pathname, search, hash} = location;
  const branchPreview = hostname.startsWith('ornek-git-') &&
    hostname.endsWith('-erasylashirbay16-6886.vercel.app');
  if (!branchPreview && hostname.endsWith('.vercel.app') && hostname !== canonicalHost) {
    location.replace('https://' + canonicalHost + pathname + search + hash);
  }
})();
