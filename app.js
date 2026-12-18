import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import{
    addEmployee,
    searchEmployee,
    listAllEmployees,
    deleteEmployee,
    updateEmployee
} from "./employeeManager.js";

const r1 = readline.createInterface({
    input,
    output
});
async function displayMenu(){
    console.log("\n Employee Management System");
    console.log("1.ADD Employee");
    console.log("2.Search Employee");
    console.log("3.List Employees");
    console.log("4.Update Employee");
    console.log("5.Delete Employee");
    console.log("6.Exit");
    const choice=await r1.question("Enter your choice:");

    console.log("You selected:",choice);
    switch(Number(choice)){
        case 1:
            const id=await r1.question("Enter employee ID: ");
            const name=await r1.question("Enter employee Name: ");
            const dept=await r1.question("Enter employee Dept: ");
            const newEmployee={
                id:Number(id),
                name:name,
                dept:dept
            };
            await addEmployee(newEmployee);
            break;
        case 2:
            const sid=await r1.question("Enter the employee ID: ");
             await searchEmployee(Number(sid));
            break;
        case 3:
          await listAllEmployees();
            break;
        case 4:
            const uId=await r1.question("Enter the employee ID: ");
            const uDept=await r1.question("Enter the updated Dept: ");

             await updateEmployee(Number(uId),uDept);
            break;
        case 5:
            const dId=await r1.question("Enter the employee ID: ");
           await  deleteEmployee(Number(dId));
            break;
        case 6:
             console.log("Exiting Employee Management System...");
             running = false;
             break;
        default:
            console.log("Invalid choice.Please try again.");
            break;
    }

}
let running=true;
while(running){

   await  displayMenu();
}
r1.close();

