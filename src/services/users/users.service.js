const { Service } = require('feathers-knex');
const hooks = require('./users.hooks');

/**
 * UsersService extends feathers-knex Service
 * Provides full CRUD with soft-delete support
 */
class UsersService extends Service {
  constructor(options) {
    super({ ...options, id: 'id', paginate: options.paginate });
  }

  /**
   * Override find to always exclude deleted users by default
   * unless explicitly requested
   */
  async find(params = {}) {
    const query = params.query || {};

    // Default: only show non-deleted users
    if (query.deleted === undefined) {
      params.query = { ...query, deleted: false };
    }

    return super.find(params);
  }

  /**
   * Override patch to handle soft deletes gracefully
   */
  async patch(id, data, params = {}) {
    // If patching to soft-delete, ensure we can find the record first
    if (id) {
      const existing = await this.get(id).catch(() => null);
      if (!existing) {
        const { NotFound } = require('@feathersjs/errors');
        throw new NotFound(`User with id ${id} not found.`);
      }
    }
    return super.patch(id, data, params);
  }

  /**
   * Disable hard DELETE — we use soft delete only
   */
  async remove(id, params = {}) {
    const { MethodNotAllowed } = require('@feathersjs/errors');
    throw new MethodNotAllowed('Hard delete is disabled. Use PATCH with { deleted: true } for soft delete.');
  }
}

module.exports = function (app) {
  const db = app.get('knexClient');

  const options = {
    Model: db,
    name: 'users',
    paginate: {
      default: 25,
      max: 100,
    },
  };

  app.use('/users', new UsersService(options));

  const service = app.service('users');
  service.hooks(hooks);
};
