/**
 * Static Keyword - 클래스에 귀속
 */
//--------------------------------------------1

/*
class IdolModel {
    name;
    year;

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
const gildong = new IdolModel('홍길동', 2026);
console.log(gildong);
*/

//---------------------------------------------2

/*
class IdolModel {
    name;
    year;
    groupName;

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
const gildong = new IdolModel('홍길동', 2026);
console.log(gildong);//IdolModel { name: '홍길동', year: 2026, groupName: undefined }
console.log(gildong.groupName);
*/

//---------------------------------------------3

/*
class IdolModel {
    name;
    year;
    static groupName;

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
const gildong = new IdolModel('홍길동', 2026);
console.log(gildong);//IdolModel { name: '홍길동', year: 2026 }
console.log(gildong.groupName); //undefined
*/

//---------------------------------------------4

/*
class IdolModel {
    name;
    year;
    static groupName = '리센느'; // 값 설정 강제로

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
}
const gildong = new IdolModel('홍길동', 2026);
console.log(gildong);//IdolModel { name: '홍길동', year: 2026 }
console.log(IdolModel.groupName);
*/

//---------------------------------------------5 함수선언

/*
class IdolModel {
    name;
    year;
    static groupName = '리센느1';

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }

    static returnGroupName() { // static 함수 선언
        return '리센느2';
    }
}
const gildong = new IdolModel('홍길동', 2026);
console.log(gildong);//IdolModel { name: '홍길동', year: 2026 }
console.log(IdolModel.groupName); //리센느1
//리센느1
console.log(IdolModel.returnGroupName()); ////리센느2
*/

//---------------------------------------------6 factory constructor
//factory constructor 만드는 방법
/**
 * factory constructor 
 */

/*
class IdolModel {
    name;
    year;

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
    //factory constructor 만든다

    static fromObject(object) {

        return new IdolModel(
            object.name,
            object.year,
        )
    }
}
const gildong2 = IdolModel.fromObject({
    name: '홍길동2',
    year: 2026,
});
console.log(gildong2);

*/

class student {
    name;
    year;

    constructor(name, year) {
        this.name = name;
        this.year = year;
    }

    static fromObject(object) {

        return new student(
            object.name,
            object.year,
        )
    }
}
const student1 = student.fromObject({
    name: '김이언',
    year: 2022,
});
console.log(student1);

// -------------------------------------------7

class IdolModel {
    name;
    year;
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
    static fromObject(object) {
        return new IdolModel(
            object.name,
            object.year,
        )
    }

    static fromList(list) {
        return new IdolModel(
            list[0],
            list[1],
        )
    }
}
const gildong2 = IdolModel.fromObject({
    name: '홍길동2',
    year: 2026,
});
console.log(gildong2);
//IdolModel { name: '홍길동2', year: 2026 }

const gildong3 = IdolModel.fromList(
    [
        '홍길동3',
        2027,
    ]
)
console.log(gildong3);

//IdolModel { name: '홍길동3', year: 2027 }


class car {
    name;
    year;
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }
    static fromObject(object) {
        return new car(
            object.name,
            object.year,
        )
    }

    static fromList(list) {
        return new car(
            list[0],
            list[1],
        )
    }
}

const car1 = car.fromList(
    [
        '테슬라',
        2023,
    ]
)
console.log(car1);

class pc {
    os;
    architecture;
    constructor(os, architecture) {
        this.os = os;
        this.architecture = architecture;
    }
    static fromObject(object) {
        return new pc(
            object.os,
            object.architecture,
        )
    }

    static fromList(list) {
        return new pc(
            list[0],
            list[1],
        )
    }
}

const pc1 = pc.fromList(
    [
        'windows',
        "x64",
    ]
)
console.log(pc1);