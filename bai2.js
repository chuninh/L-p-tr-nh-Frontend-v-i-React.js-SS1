let a = 5;
console.log("Trước:", a);

if (typeof a === "number") {
  a = 10; 
  console.log("Sau khi gán lại a:", a); // 10
} else {
  console.log("a không phải số, không gán");
}

let arr = [1, 2, 3];
arr.push(4); 
console.log("Sau khi push:", arr); 

arr = [5, 6];
console.log("Sau khi gán lại arr:", arr); 
