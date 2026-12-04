export const up = async (client) => {
  await client.query(`
    create table if not exists products(
      id serial primary key,
      name varchar(200) not null,
      description text,
      price numeric(10, 2) not null,
      stock integer default 0,
      image_url text,
      category_id integer not null,
      created_by integer not null,
      created_at timestamp default current_timestamp,
      updated_at timestamp default current_timestamp,
      foreign key (category_id) references categories(id) on delete restrict,
      foreign key (created_by) references users(id) on delete cascade
    )
  `);
};

export const down = async (client) => {
  await client.query(`drop table if exists products`);
};