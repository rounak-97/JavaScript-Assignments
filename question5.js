/*

Prepare a JS program to build a class 'Employee' 
with properties of empName, empId, empDesg, experience. 

There will be a method which will show the salary of the employees depending on their designation and experience year. 

a. If designation is 'Manager' experience more than 8 years, salary will be Rs.120000 and experience is less or equal 8 years salary will be Rs. 95000 
Meaning -------> Manager → >8 yrs → 120000; ≤8 yrs → 95000

b. If designation is 'TL", experience is more than 4 years, salary will be Rs. 85000, and less or equal to 4 years then Rs. 75000 
Meaning -------> TL → >4 yrs → 85000; ≤4 yrs → 75000

c. For others Rs. 45000
Meaning -------> Others → 45000

*/

// CODE STARTS HERE ---->

// Building the Employee class
class Employee {

    // constructor to store employee details
    constructor(empName, empId, empDesg, experience) {
        this.empName = empName;
        this.empId = empId;
        this.empDesg = empDesg; //designation
        this.experience = experience;  //years of experience
    }
    // method to calculate salary based on rules
    calculateSalary() {
        // For Manager designation
        if (this.empDesg === 'Manager') {
            if (this.experience > 8) {
                return 120000;
            } else {
                return 95000;
            }
        }

        // For TL designation
        else if (this.empDesg === 'TL') {
            if (this.experience > 4) {
                return 85000;
            } else {
                return 75000;
            }
        }

        // For other designations
        else {
            return 45000;
        }
    }
}


// ------ Testing the program -------

// Creating some employee objects
let emp1 = new Employee("Rounak", 101, "Manager", 10);
let emp2 = new Employee("Priya", 102, "Manager", 5);
let emp3 = new Employee("Amit", 103, "TL", 6);
let emp4 = new Employee("Sneha", 104, "TL", 3);
let emp5 = new Employee("Raj", 105, "Developer", 2);


// Printing salaries in normal console.log format
console.log("Name: " + emp1.empName + " (ID: " + emp1.empId + ")\nSalary:" + emp1.calculateSalary()+"\n");
console.log("Name: " + emp2.empName + " (ID: " + emp2.empId + ")\nSalary:" + emp2.calculateSalary()+"\n");
console.log("Name: " + emp3.empName + " (ID: " + emp3.empId + ")\nSalary:" + emp3.calculateSalary()+"\n");
console.log("Name: " + emp4.empName + " (ID: " + emp4.empId + ")\nSalary:" + emp4.calculateSalary()+"\n");
console.log("Name: " + emp5.empName + " (ID: " + emp5.empId + ")\nSalary:" + emp5.calculateSalary()+"\n");