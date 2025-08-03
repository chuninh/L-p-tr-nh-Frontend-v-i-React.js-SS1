const checkParity = a => {
    if (typeof a !== "number" || Number.isNaN(a)) {
      console.log(`${a} is not a number`);
      return;
    }
    if (!Number.isInteger(a)) {
      console.log(`${a} is not an integer`);
      return;
    }
    const message = (a % 2 === 0)
      ? `${a} is an even number`
      : `${a} is odd`;
    console.log(message);
  };
  
  // Ví dụ:
  checkParity("a");  
  checkParity(10);    
  checkParity(7);     
  checkParity(7.5);   
  