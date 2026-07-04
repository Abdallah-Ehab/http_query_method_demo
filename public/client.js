async function fetchFilteredData(etag) {
  const response = await fetch('/search', {
    method: 'QUERY',
    headers: {
      'Content-Type': 'application/json',
      'If-None-Match': etag
    },
    body: JSON.stringify({
      status: 'active',
      dateRange: { start: '2026-01-01', end: '2026-06-01' },
      advancedFilters: {
        includeDeleted: false,
        tags: ['backend', 'networking']
      }
    })
  });

  if (response.status === 304) {
    console.log('Data unchanged, using cached version');
    return;
  }

  const data = await response.json();
  console.log('Results:', data);
}

document.getElementById('uncached').addEventListener('click', () => {
  fetchFilteredData('"different-hash"');
});

document.getElementById('cached').addEventListener('click', () => {
  fetchFilteredData('"hash-xyz123"');
});
