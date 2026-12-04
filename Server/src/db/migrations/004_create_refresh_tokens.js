export const up = async (client) => {
  await client.query(`
    create table if not exists refresh_tokens(
      id serial primary key,
      user_id integer not null references users(id) on delete cascade,
      token_hash varchar(64) not null unique,
      expires_at timestamptz not null,
      created_at timestamptz default current_timestamp
    )
  `);
};

export const down = async (client) => {
  await client.query(`drop table if exists refresh_tokens`);
};