const mergeSorted = (a, b) => {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      throw new Error("Cả hai tham số phải là mảng.");
    }
  
    const result = [];
    let i = 0, j = 0;
  
    while (i < a.length && j < b.length) {
      if (a[i] <= b[j]) {
        result.push(a[i++]);
      } else {
        result.push(b[j++]);
      }
    }
  
    return result.concat(a.slice(i), b.slice(j));
  };
  
  console.log(mergeSorted([1, 2, 3, 5, 9], [4, 6, 7, 8]));
  
  