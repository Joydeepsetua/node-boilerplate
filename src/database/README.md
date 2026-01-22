# Database Commands

Create a new migration file:

```bash
npx sequelize-cli migration:generate --name file-name
```

Run all pending migrations:

```bash
npx sequelize-cli db:migrate
```

Run migrations up to a specific migration:

```bash
npx sequelize-cli db:migrate --to XXXXXXXXXXXXXX-migration-name.js
```

Undo the last migration:

```bash
npx sequelize-cli db:migrate:undo
```

Undo all migrations up to a specific migration:

```bash
npx sequelize-cli db:migrate:undo:all --to XXXXXXXXXXXXXX-create-posts.js
```

Create a new seeder file:

```bash
npx sequelize-cli seed:generate --name demo-user
```

Run all pending seeders (only runs seeders that haven't been executed yet):

```bash
npx sequelize-cli db:seed:all
```

Run a specific seeder:

```bash
npx sequelize-cli db:seed --seed XXXXXXXXXXXXXX-seeder-name.js
```

Undo the last seeder:

```bash
npx sequelize-cli db:seed:undo
```

Undo a specific seeder:

```bash
npx sequelize-cli db:seed:undo --seed name-of-seed-as-in-data
```

Undo all seeders:

```bash
npx sequelize-cli db:seed:undo:all
```

