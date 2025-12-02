class Student{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }

    dislay(){
        console.log('name: '+this.name);
        console.log('age: '+this.age);
    }
}

const stu = new Student('mansi',20);
stu.dislay();