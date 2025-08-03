const students = [
    { id: 1, name: "Nguyễn A" },
    { id: 2, name: "Trần B" },
    { id: 3, name: null }, 
  ];
  
  students.forEach(student => {
    const id = student.id;
    
    const name = student.name ?? "Bạn";
    console.log(`Xin chào ${name}! Mã số: ${id}.`);
  });
  