/**
 * Super keyword and Override
 */
//-----------------------------------1

/*
class IdolModel {
    name;
    year;
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
class FemaleIdolModel extends IdolModel {
    part;
    constructor(name, year, part) {
        this.name = name;
        this.year = year;
        this.part = part;
    }
}
*/

//------------------------------2

/*
class IdolModel {
    name;
    year;
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
class FemaleIdolModel extends IdolModel {
    part;

    constructor(name, year, part) {
        super(name, year);
        this.part = part;
    }
}
const widol1 = new FemaleIdolModel('여자아이돌1', 2026, '보컬');
console.log(widol1);
*/

//------------------------------3 함수 추가

/*
class IdolModel {
    name;
    year;
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
    sayHello() { //함수 추가
        return `안녕하세요 ${this.name}입니다.`;
    }
}
class FemaleIdolModel extends IdolModel {
    part;
    constructor(name, year, part) {
        super(name, year);
        this.part = part;
    }
}
const widol2 = new IdolModel('여자아이돌2', 2026);
console.log(widol2)

console.log(widol2.sayHello());

6
*/

//------------------------------4 함수 새로 정의 오버라이딩
class IdolModel {
    name;
    year;
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
    sayHello() { //함수 추가
        return `안녕하세요 ${this.name}입니다.`;
    }
}
class FemaleIdolModel extends IdolModel {
    part;

    constructor(name, year, part) {
        super(name, year);
        this.part = part;
    }

    sayHello() {
        return `안녕하세요 ${super.name}입니다. ${this.part}를 맡고있습니다.`;//1
        return `안녕하세요 ${this.name}입니다. ${this.part}를 맡고있습니다.`; //2
        return `${super.sayHello()} ${this.part}를 맡고있습니다.`; //3
    }
}
const widol3 = new FemaleIdolModel('여자아이돌3', 2026, '보컬');
console.log(widol3)
console.log(widol3.sayHello());//1,2,3