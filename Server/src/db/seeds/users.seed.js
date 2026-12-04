import bcrypt from "bcryptjs";

const users = [
  { name: "Admin",       email: "admin@shophub.com",   password: "Admin12345",  role: "admin",  status: "approved" },
  { name: "Sara Trader", email: "trader@shophub.com",  password: "Trader12345", role: "trader", status: "approved" },
  { name: "Omar Trader", email: "pending@shophub.com", password: "Trader12345", role: "trader", status: "pending" },
  { name: "Lina User",   email: "user@shophub.com",    password: "User12345",   role: "user",   status: "approved" },
];

export const seedUsers = async (client) => {
  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await client.query(
      `insert into users (name, email, hashed_password, role, status)
       values ($1, $2, $3, $4, $5)
       on conflict (email) do nothing`,
      [user.name, user.email, hashedPassword, user.role, user.status]
    );
  }
  console.log(`🌱 users seeded (${users.length})`);
};