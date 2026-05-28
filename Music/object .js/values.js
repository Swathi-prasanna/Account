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
for (let key in student) {
  console.log(key, ":", student[key]);
}

