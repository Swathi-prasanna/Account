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

const updatedStudent = {
    student,
  age: 21,
  college: "JNTU"
};
console.log("Updated Student:");
console.log(updatedStudent);
console.log(updatedStudent.age);      
console.log(updatedStudent.college);  


