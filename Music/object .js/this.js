const person = {
  firstName: "swathi",
  lastName: "sai",

  fullName() {
    console.log(this.firstName + " " + this.lastName);
  }
};

person.fullName();