const { BadRequest, NotFound } = require('@feathersjs/errors');

/**
 * Validation hook: Ensure required fields are present and valid on create
 */
const validateUserCreate = async (context) => {
  const { data } = context;

  if (!data.name || data.name.trim().length < 2) {
    throw new BadRequest('Name must be at least 2 characters.');
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new BadRequest('A valid email address is required.');
  }
  const validGenders = ['Male', 'Female', 'Other', 'Prefer not to say'];
  if (!data.gender || !validGenders.includes(data.gender)) {
    throw new BadRequest(`Gender must be one of: ${validGenders.join(', ')}.`);
  }

  // Sanitize
  context.data = {
    ...data,
    name: data.name.trim(),
    email: data.email.toLowerCase().trim(),
    deleted: false,
    deleted_at: null,
  };

  return context;
};

/**
 * Validation hook: Ensure patch data is valid
 */
const validateUserPatch = async (context) => {
  const { data } = context;

  if (data.name !== undefined && data.name.trim().length < 2) {
    throw new BadRequest('Name must be at least 2 characters.');
  }
  if (data.email !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new BadRequest('A valid email address is required.');
  }

  // Handle soft delete — set deleted_at timestamp automatically
  if (data.deleted === true && !data.deleted_at) {
    context.data = { ...data, deleted_at: new Date().toISOString() };
  } else if (data.deleted === false) {
    context.data = { ...data, deleted_at: null };
  }

  return context;
};

/**
 * After hook: Remove sensitive/internal fields from responses
 */
const sanitizeResponse = async (context) => {
  const sanitize = (user) => {
    const { deleted_at, ...rest } = user;
    return rest;
  };

  if (context.result) {
    if (Array.isArray(context.result.data)) {
      context.result.data = context.result.data.map(sanitize);
    } else if (Array.isArray(context.result)) {
      context.result = context.result.map(sanitize);
    } else {
      context.result = sanitize(context.result);
    }
  }
  return context;
};

/**
 * After find hook: Always filter out deleted users from list queries
 * (extra safety layer on top of query params)
 */
const filterDeletedFromResults = async (context) => {
  if (context.method === 'find' && context.result) {
    const filter = (users) => users.filter((u) => !u.deleted);
    if (Array.isArray(context.result.data)) {
      context.result.data = filter(context.result.data);
      context.result.total = context.result.data.length;
    } else if (Array.isArray(context.result)) {
      context.result = filter(context.result);
    }
  }
  return context;
};

module.exports = {
  before: {
    all: [],
    find: [],
    get: [],
    create: [validateUserCreate],
    update: [],
    patch: [validateUserPatch],
    remove: [],
  },
  after: {
    all: [sanitizeResponse],
    find: [filterDeletedFromResults],
    get: [],
    create: [],
    update: [],
    patch: [],
    remove: [],
  },
  error: {
    all: [],
  },
};
