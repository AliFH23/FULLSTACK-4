// بنربط المنتج بالـ category والتاجر بالاسم والإيميل، مش بالـ id
// لأن الـ ids ممكن تختلف من جهاز لجهاز
const products = [
  { name: "iPhone 15",      description: "Apple smartphone",      price: 899.99, stock: 10, category: "Electronics", owner: "trader@shophub.com" },
  { name: "Wireless Mouse", description: "Bluetooth mouse",       price: 19.99,  stock: 40, category: "Electronics", owner: "trader@shophub.com" },
  { name: "T-Shirt",        description: "Cotton t-shirt",        price: 15.0,   stock: 50, category: "Clothes",     owner: "trader@shophub.com" },
  { name: "Clean Code",     description: "Book by Robert Martin", price: 30.0,   stock: 20, category: "Books",       owner: "trader@shophub.com" },
  { name: "Football",       description: "Size 5 ball",           price: 25.0,   stock: 15, category: "Sports",      owner: "trader@shophub.com" },
  { name: "Desk Lamp",      description: "LED lamp",              price: 20.0,   stock: 30, category: "Home",        owner: "trader@shophub.com" },
];

export const seedProducts = async (client) => {
  for (const product of products) {
    await client.query(
      `insert into products (name, description, price, stock, category_id, created_by)
       select $1::varchar, $2::text, $3::numeric, $4::integer, c.id, u.id
       from categories c, users u
       where c.name = $5 and u.email = $6
         and not exists (select 1 from products where name = $1::varchar)`,
      [product.name, product.description, product.price, product.stock, product.category, product.owner]
    );
  }
  console.log(`🌱 products seeded (${products.length})`);
};