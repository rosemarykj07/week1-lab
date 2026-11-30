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
const pages =543;

if (pages>500){
    console.log("long books");
}else if (pages >200){
    console.log("medium book");
}else{
    console.log("short book");
}

const bookSize =(pages)=>{
    if (pages>500) return "long book";
    if (pages>200) return "medium book";
    return "short";
};
console.log(bookSize(566));
console.log(bookSize(167));

book.forEach((book) => {
  console.log(book.title + ": " + bookSize(book.pages));
});