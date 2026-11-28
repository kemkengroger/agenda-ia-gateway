const jwt = require('jsonwebtoken');

const unauthorized = (res) => res.status(401).json({
  code: 'NON_AUTHENTIFIE',
  message: 'Jeton absent, expiré ou invalide.'
});

module.exports = {
  version: '1.0.0',
  schema: {
    $id: 'https://agenda-ia.example/schemas/jwt-auth-plugin.json',
    type: 'object',
    properties: {
      package: {
        type: 'string'
      },
      secret: {
        type: 'string',
        minLength: 1
      }
    },
    required: ['package', 'secret'],
    additionalProperties: false
  },
  init: (context) => {
    context.registerPolicy({
      name: 'jwt-auth',
      schema: {
        $id: 'https://agenda-ia.example/schemas/jwt-auth-policy.json',
        type: 'object'
      },
      policy: () => (req, res, next) => {
        const match = /^Bearer\s+(\S+)$/i.exec(req.get('authorization') || '');
        if (!match) {
          return unauthorized(res);
        }

        return jwt.verify(match[1], context.settings.secret, (error) => {
          if (error) {
            return unauthorized(res);
          }

          return next();
        });
      }
    });
  }
};
