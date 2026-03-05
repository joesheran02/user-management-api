const usersService = require('./users/users.service');

module.exports = function (app) {
  app.configure(usersService);
};
