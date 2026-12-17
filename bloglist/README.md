# Part 13: Relational databases

Bloglist backend with PostgreSQL and Sequelize (exercises 13.1-13.24 feature set):
blogs CRUD with search and likes ordering, users, JWT login with sessions and
logout, disabled accounts, year validation, authors aggregation, reading lists
(many-to-many) with mark-as-read and read/unread filtering, and database
migrations via Umzug instead of sync.

Run: set DATABASE_URL to a PostgreSQL connection string, then `npm start`
(migrations run on startup). Tests use in-memory SQLite: `npm test`.
