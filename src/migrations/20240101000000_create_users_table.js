/**
 * Migration: Create users table
 * Handles full user model with soft delete support
 */
exports.up = async function (knex) {
  // Create custom ENUM type for gender
  await knex.raw(`
    DO $$ BEGIN
      CREATE TYPE gender_type AS ENUM ('Male', 'Female', 'Other', 'Prefer not to say');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `);

  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable();
    table.string('email', 255).notNullable().unique();
    table.specificType('gender', 'gender_type').notNullable().defaultTo('Prefer not to say');
    table.string('phone', 20).nullable();
    table.string('avatar_url', 500).nullable();
    table.string('role', 50).notNullable().defaultTo('user');
    table.boolean('active').notNullable().defaultTo(true);
    table.boolean('deleted').notNullable().defaultTo(false);
    table.timestamp('deleted_at').nullable();
    table.timestamps(true, true); // created_at, updated_at
  });

  // Index for performance on common queries
  await knex.schema.table('users', (table) => {
    table.index(['deleted'], 'idx_users_deleted');
    table.index(['gender'], 'idx_users_gender');
    table.index(['email'], 'idx_users_email');
    table.index(['created_at'], 'idx_users_created_at');
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('users');
  await knex.raw('DROP TYPE IF EXISTS gender_type;');
};
