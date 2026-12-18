import fs from "node:fs/promises";
const filePath="./data/employees.json";
async function getEmployees() {
    try{
        const data= await fs.readFile(filePath,"utf8");
   const employees= JSON.parse(data);
    return employees;
    }
    catch(error){
        console.log("Something went wrong:",error.message);
        return [];
    }
}
async function saveEmployees(employees) {
    try{
        const data=JSON.stringify(employees,null,2);
        await fs.writeFile(filePath,data);
    console.log("Employees saved successfully");
    return true;
    }
    catch(error){
        console.log("Something went wrong:",error.message);
        return false;
    }
    
}
export async function addEmployee(newEmployee){
    if(!newEmployee.id||!newEmployee.name||!newEmployee.dept){
        console.log("Please provide all employee details");
        return;
    }
    const employees = await getEmployees();
   const employee= employees.find(emp=>emp.id===newEmployee.id);
   if(employee){
    console.log("Employee already exist with particular id");
    return;
   }
   else{
employees.push(newEmployee);
    const success=await saveEmployees(employees);
    if(success){

        console.log("Employee added successfully");
    }
    else{
        console.log("Employee could not be added");
    }
   }
    
}
export async function searchEmployee(id){
    if(!id){
        console.log("Please provide employee ID");
        return;
    }
    const employees=await getEmployees();
    const employee= employees.find(emp=>emp.id===id);
    if(employee){
        console.log("employee found :",employee);
    }
    else{
        console.log("employee not found");
    }
}
export async function listAllEmployees(){
    const employees=await getEmployees();
    if(employees.length===0){
        console.log("No employees found");
        return;
    }
    for( const employee of employees){
        console.log("ID:",employee.id);
        console.log("Name:",employee.name);
        console.log("Dept:",employee.dept);
        console.log("------------------");
    }
}
export async function deleteEmployee(id){
    if(!id){
        console.log("Please provide ID");
        return;
    }
    const employees=await getEmployees();
   const employee=   employees.findIndex(emp=>emp.id===id);
   if(employee===-1){
    console.log("Employee not found");
    return;
   }
  employees. splice(employee,1);
   const success=await saveEmployees(employees);
    if(success){

        console.log("Employee deleted successfully");
    }
    else{
        console.log("Employee could not be deleted");
    }
}
export async function updateEmployee(id,newDept){
    if(!id||!newDept){
        console.log("Please provide employee ID and department");
        return;
    }
    const employees=await getEmployees();
    const employee=employees.find(emp=>emp.id===id);
    if(employee){

        employee.dept=newDept;
         const success=await saveEmployees(employees);
    if(success){

        console.log("Employee updated successfully");
    }
    else{
        console.log("Employee could not be updated");
    }
    }

    else{
        console.log("Employee not found");
    }

}


