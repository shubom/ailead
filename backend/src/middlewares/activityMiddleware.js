const ActivityLog = require('../models/ActivityLog');

const logActivity = (module, action) => {
  return async (req, res, next) => {
    // We'll log after the response is sent to not block the request
    res.on('finish', async () => {
      if (res.statusCode >= 200 && res.statusCode < 300 && req.user) {
        try {
          await ActivityLog.create({
            orgId: req.user.orgId,
            userId: req.user._id,
            userName: req.user.name,
            module,
            action,
            details: {
              method: req.method,
              url: req.originalUrl,
              params: req.params,
              query: req.query,
              body: req.method !== 'GET' ? req.body : undefined
            },
            ipAddress: req.ip,
            userAgent: req.get('User-Agent')
          });
        } catch (err) {
          console.error('Activity Logging Failed:', err);
        }
      }
    });
    next();
  };
};

module.exports = logActivity;
