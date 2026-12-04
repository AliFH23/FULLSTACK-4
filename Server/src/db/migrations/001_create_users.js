export const up = async (client) => {
  await client.query(`
    create table if not exists users(
      id serial primary key,
      name varchar(200) not null,
      email varchar(150) unique not null,
      hashed_password varchar(200) not null,
      role varchar(20) not null default 'user' check (role in ('admin', 'user', 'trader')),
      status varchar(20) not null default 'approved' check (status in ('pending', 'approved', 'rejected')),
      created_at timestamp default current_timestamp,
      updated_at timestamp default current_timestamp
    )
  `);
};

export const down = async (client) => {
  await client.query(`drop table if exists users`);
};