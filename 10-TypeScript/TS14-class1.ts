class Person{
    fname;
    lname;
    constructor(fname:string,lname:string)
    {
        this.fname=fname;
        this.lname=lname;
    }
}
let p = new Person("Ravi","Kanth");
console.log(p.fname);
console.log(p.lname);

