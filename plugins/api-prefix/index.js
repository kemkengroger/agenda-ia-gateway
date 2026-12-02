module.exports = {
  version: '1.0.0',
  schema: {
    $id: 'https://agenda-ia.example/schemas/api-prefix-plugin.json',
    type: 'object',
    properties: {
      package: {
        type: 'string'
      }
    },
    required: ['package'],
    additionalProperties: false
  },
  init: (context) => {
    context.registerPolicy({
      name: 'strip-api-prefix',
      schema: {
        $id: 'https://agenda-ia.example/schemas/strip-api-prefix-policy.json',
        type: 'object'
      },
      policy: () => (req, res, next) => {
        const path = req.url.replace(/^\/api\/v1(?=\/|\?|$)/, '');
        req.url = path.startsWith('/') ? path : `/${path}`;
        return next();
      }
    });
  }
};
