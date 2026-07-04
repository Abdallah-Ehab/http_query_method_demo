import express from 'express';
const app = express();

app.use(express.static('public'));
app.use(express.json());

app.all('/search', (req, res, next) => {
  if (req.method !== 'QUERY') {
    return next();
  }

  const { status, dateRange } = req.body;
  console.log('Received QUERY with filters:', status, dateRange);

  const etag = '"hash-xyz123"';
  const ifNoneMatch = req.headers['if-none-match'];

  if (ifNoneMatch === etag) {
    return res.status(304).end();
  }

  res.set({
    'Cache-Control': 'public, max-age=3600',
    'ETag': etag
  });

  res.status(200).json({
    message: 'Data fetched successfully using QUERY method',
    results: []
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
