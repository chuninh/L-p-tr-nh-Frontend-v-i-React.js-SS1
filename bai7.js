const sumArrays = (...arrays) =>
    arrays.map(arr =>
      Array.isArray(arr)
        ? arr.reduce((sum, v) => sum + (typeof v === "number" ? v : 0), 0)
        : 0
    );
  
  console.log(sumArrays([1, 2], [6, 7, 8], [12, 8])); 
  
  console.log(sumArrays([], [5], [1, "x", 4])); 
  console.log(sumArrays("not array", [3, 4]));   