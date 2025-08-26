class Employee7 
{
    empCode: number;
    empName: string;

    constructor(code:number,name:string){
        this.empName = name;
        this.empCode = code;
    }
    display = () =>console.log(this.empCode+ ' ' + this.empName)

}
let emp7 = new Employee7(1,"Ram");
emp7.display();