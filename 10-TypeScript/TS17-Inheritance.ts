class Person1{
    name:string;
    constructor(name:string){
        this.name = name;

    }
}
class Employee2 extends Person1{
    empCode:number;
    constructor(empCode,name){
        super(name);
        this.empCode = empCode;
    }
    displayName():void{
        console.log("Name = " + this.name + "Employee Code = " +this.empCode);
        
    }
}
let emp3 = new Employee2(100,"Ramesh");
emp3.displayName();