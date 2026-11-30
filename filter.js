// const number = [1,2,3,4,5,6,7,8];
// const result = number.filter((n)=> n%2===0);
// console.log(result);

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return await res.json();
}

async function main() {
  const users = await getUsers();

  const names = users.map((user) => user.name);
  console.log(names);
  console.log(users.length);

  const bizUsers = users.filter((user)=>user.email.endsWith(".biz"));
  console.log(bizUsers.length);
}

main();
