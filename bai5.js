const response = {
    data: {
        id: 1,
        title: "Destructuring in JavaScript",
        author: {
            name: "Dev",
            email: "Dev@gmail.com",
        },
    },
};
const {data} =response;
const {id,title,author} = data;
const {name,email} = author;
console.log("title:",title);
console.log("author:",author);
console.log("authorName:",author.name);
console.log("authorEmail:",author.email);

