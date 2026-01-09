// IMMUTABLE UPDATES - Don't change the original, make a new one
// Why? React checks if something changed by looking at the reference
// If you change the original, React thinks nothing changed and won't update the UI!

export const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
];

// ARRAYS

// Add item:
// ❌ Bad: users.push({ id: 3, name: "Bob" });
// ✅ Good: const newUsers = [...users, { id: 3, name: "Bob" }];

// Remove item:
// ❌ Bad: users.splice(1, 1);
// ✅ Good: const filtered = users.filter(user => user.id !== 2);

// Update item:
// ❌ Bad:
// const user = users.find(u => u.id === 1);
// user.name = "Johnny"; // changes the original!

// ✅ Good:
// const updated = users.map(user =>
//   user.id === 1 ? { ...user, name: "Johnny" } : user
// );

// OBJECTS

export const profile = {
  name: "John",
  age: 30,
  address: { city: "NYC" },
};

// Update property:
// ❌ Bad: profile.age = 31;
// ✅ Good: const updatedProfile = { ...profile, age: 31 };

// Update nested property:
// ❌ Bad: profile.address.city = "LA";
// ✅ Good:
// const updatedNested = {
//   ...profile,
//   address: { ...profile.address, city: "LA" }
// };

// REACT EXAMPLE

// ❌ Bad way:
// const [users, setUsers] = useState([{ id: 1, name: "John" }]);
// users.push({ id: 2, name: "Jane" }); // changes original
// setUsers(users); // React sees same reference, won't update!

// ✅ Good way:
// const [users, setUsers] = useState([{ id: 1, name: "John" }]);
// setUsers([...users, { id: 2, name: "Jane" }]); // new array, React updates
