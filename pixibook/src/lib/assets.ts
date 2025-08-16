import JSZip from 'jszip';
export async function downloadAllAssets(assets: string[]) {
  if (!assets || assets.length === 0) return;
  const zip = new JSZip();
  for (const url of assets) {
    try { const res = await fetch(url); const blob = await res.blob(); const name = url.split('/').pop() || 'asset'; zip.file(name, blob); }
    catch (e) { console.warn('Failed to fetch asset', url, e); }
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'assets.zip'; a.click();
  URL.revokeObjectURL(a.href);
}
