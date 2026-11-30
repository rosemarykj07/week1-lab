fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((res) => {
    console.log("Status:", res.status);
    return res.json();
  })
  .then((user) => {
    console.log("Name:", user.name);
    console.log("City:", user.address.city);
  });