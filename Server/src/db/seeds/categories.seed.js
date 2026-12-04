const categories = [
  { name: "Electronics", description: "Phones, laptops and accessories" },
  { name: "Clothes",     description: "Men and women clothes" },
  { name: "Books",       description: "Programming and novels" },
  { name: "Sports",      description: "Sports equipment" },
  { name: "Home",        description: "Home and kitchen" },
];

export const seedCategories = async (client) => {
  for (const category of categories) {
    await client.query(
      `insert into categories (name, description)
       values ($1, $2)
       on conflict (name) do nothing`,
      [category.name, category.description]
    );
  }
  console.log(`🌱 categories seeded (${categories.length})`);
};