const employee={
    name:'tanvir',
    designation:'qa',
    salary:20000,
    experience:1,
    age:33

}

// Object.freeze(employee);
Object.seal(employee);
console.log(employee);
// if you use freeze that means no one can use add or delete or modify something 
// if you want to delete something or some property and value use delete key wards and obj namae .property jaita delete kortea chayo .. okk 
delete employee.experience;
console.log(employee);
employee.salary=employee.salary+5000;
employee.location='Dhaka';
console.log(employee);

// if we use seal that means we can only use modify but not use add or delete thing ... okk 

console.log(employee);