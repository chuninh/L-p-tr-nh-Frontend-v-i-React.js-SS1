const insertArray = (arr1, arr2, pos) => {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
      console.log("Lỗi: cả hai tham số đầu tiên phải là mảng.");
      return;
    }
    if (!Number.isInteger(pos) || pos < 0 || pos > arr1.length) {
      console.log(`Vị trí ${pos} không hợp lệ. Phải là số nguyên từ 0 đến ${arr1.length}.`);
      return;
    }
    const result = [...arr1.slice(0, pos), ...arr2, ...arr1.slice(pos)];
    console.log(result);
    return result;
  };
  
  insertArray([1, 2, 3, 7, 8], [4, 5, 6], 3); 

  
  insertArray(["a", "b", "e", "f"], ["c", "d"], 2); 
  
  
  insertArray([1,2,3], [4,5], 5); 
 
  
  insertArray("not array", [1], 1); 
 
  