const original = {
  name: "John",
  address: { city: "NYC" },
  hobbies: ["reading", "gaming"],
};

const shallowCopy = { ...original };
shallowCopy.address.city = "LA";

export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

const copy = deepClone(original);
copy.address.city = "LA";

// example:
const user = { id: 1, profile: { name: "John", age: 30 } };

//mutates original
user.profile.age = 31;

//does not mutate original
const updatedUser = deepClone(user);
updatedUser.profile.age = 31;
