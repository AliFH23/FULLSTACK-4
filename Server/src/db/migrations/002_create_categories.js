export const up = async (client) => {
  await client.query(`
    create table if not exists categories(
      id serial primary key,
      name varchar(30) not null unique,
      description text,
      is_archived boolean default true,
      status varchar(20) not null default 'approved' check (status in ('pending', 'approved', 'rejected')),
      created_at timestamp default current_timestamp,
      updated_at timestamp default current_timestamp
    )
  `);
};

export const down = async (client) => {
  await client.query(`drop table if exists categories`);
};