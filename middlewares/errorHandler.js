module.exports = (err, res, res, next) => {
  console.error(err.stack);
  res.staus(500).json({ error: err.message || 'internal server error' });
};
