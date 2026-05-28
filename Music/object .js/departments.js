const company = {
  name: "Tech Solutions",
  departments: {
    hr: {
      id: 1,
      name: "Human Resources",
      description: "Handles employees"
    },
    dev: {
      id: 2,
      name: "Development",
      description: "Builds software"
    },
    testing: {
      id: 3,
      name: "Testing",
      description: "Checks software quality"
    }
  }
};
for (let dept in company.departments) {
  const d = company.departments[dept];

  console.log("Department ID:", d.id);
  console.log("Department Name:", d.name);
  console.log("Description:", d.description);
}
console.log(company.departments?.marketing?.name);