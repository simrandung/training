var Employee7 = /** @class */ (function () {
    function Employee7(code, name) {
        var _this = this;
        this.display = function () { return console.log(_this.empCode + ' ' + _this.empName); };
        this.empName = name;
        this.empCode = code;
    }
    return Employee7;
}());
var emp7 = new Employee7(1, "Ram");
emp7.display();
