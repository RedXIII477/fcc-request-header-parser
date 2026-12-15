module.exports = function registerRoutes(app) {
  app.get('/api/whoami', (req, res) => {
    res.json({
      ipaddress: req.ip,
      language: req.get('accept-language') || '',
      software: req.get('user-agent') || ''
    });
  });
};
