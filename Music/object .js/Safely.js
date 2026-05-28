const student = {
  name: "Rahul",
  age: 20,
  course: "B.Tech",
  address: {
    city: "Hyderabad",
    state: "Telangana",
    pincode: 500001
  }
};

console.log(student);


console.log(student.address?.city);
console.log(student.contact?.phone); 
