const person ={
    name:"rose",
    age:22,
    city:"kochi"
};

console.log(person);
console.log(person.name);
console.log(person.age);
console.log(person.city);

person.city="fortkochi";
console.log(person);

const book =[ 
    {
    title :"Harry Potter",
    author: "Robert Wilson",
    pages:297
    },
    {
    title :"Iron Man",
    author: "Stan Lee",
    pages:543
    },
    {
    title :"Spider Man",
    author: "Sonny",
    pages:357
    },
];

console.log(book);
const title = book.map((bk)=>bk.title);
console.log(title);

book.forEach((book)=>{
    console.log(book.title + " by " + book.author);
});

const short = book.filter((book) => book.pages < 400);
console.log(short.map((book) => book.title));

const total = book.reduce((sum, book) => sum + book.pages, 0);
console.log(total);