function validate(schema) {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      return next();
    } catch (error) {
      const issues = Array.isArray(error?.issues)
        ? error.issues.map((issue) => ({
            field: issue.path?.join('.') || 'body',
            message: issue.message,
          }))
        : [{ field: 'body', message: error.message || 'Dados inválidos' }];

      return res.status(400).json({
        message: 'Dados inválidos',
        errors: issues,
      });
    }
  };
}

module.exports = validate;
