/**
 * Seed file: Populate users table with realistic sample data
 */
const users = [
  { name: 'Alice Johnson', email: 'alice.johnson@example.com', gender: 'Female', phone: '+91-7727362187', role: 'admin', active: true, deleted: false },
  { name: 'Bob Smith', email: 'bob.smith@example.com', gender: 'Male', phone: '+91-7652715638', role: 'user', active: true, deleted: false },
  { name: 'Carol White', email: 'carol.white@example.com', gender: 'Female', phone: '+91-9988546788', role: 'user', active: true, deleted: false },
  { name: 'David Brown', email: 'david.brown@example.com', gender: 'Male', phone: '+91-9090787650', role: 'user', active: false, deleted: false },
  { name: 'Eva Martinez', email: 'eva.martinez@example.com', gender: 'Female', phone: '+91-6580938888', role: 'user', active: true, deleted: false },
  { name: 'Frank Lee', email: 'frank.lee@example.com', gender: 'Male', phone: '+91-7899788023', role: 'user', active: true, deleted: false },
  { name: 'Grace Kim', email: 'grace.kim@example.com', gender: 'Female', phone: '+91-8988212738', role: 'moderator', active: true, deleted: false },
  { name: 'Henry Wilson', email: 'henry.wilson@example.com', gender: 'Male', phone: '+91-7866572038', role: 'user', active: true, deleted: false },
  { name: 'Iris Chen', email: 'iris.chen@example.com', gender: 'Female', phone: '+91-9879387383', role: 'user', active: true, deleted: false },
  { name: 'James Taylor', email: 'james.taylor@example.com', gender: 'Male', phone: '+91-8349873483', role: 'user', active: true, deleted: true },
];

exports.seed = async function (knex) {
  // Clear existing entries
  await knex('users').del();

  // Insert seed data with timestamps
  await knex('users').insert(
    users.map((u) => ({
      ...u,
      deleted_at: u.deleted ? new Date().toISOString() : null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }))
  );
};
