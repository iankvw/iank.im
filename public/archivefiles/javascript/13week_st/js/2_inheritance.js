/**
 * Inheritance
 */
//-------------------------------------------1
                  
class IdolModel{
    name;
    year;

    constructor(name, year){
        this.name = name;
        this.year = year;
    }
}
class FemaleIdolModel extends IdolModel {
    dance(){
        return '여자 아이돌이 춤을 춥니다.';
    }
}
class MaleIdolModel extends IdolModel{
    sing(){
        return '남자 아이돌이 노래를 부릅니다.';
    }
}
const widol1 = new FemaleIdolModel('여자아이돌1', 2026);
console.log(widol1); //FemaleIdolModel { name: '여자아이돌1', year: 2026 }

const midol1 = new MaleIdolModel('남자아이돌1', 2026);
console.log(midol1); //MaleIdolModel { name: '남자아이돌1', year: 2026 }


class car{
    name;
    year;

    constructor(name, year){
        this.name = name;
        this.year = year;
    }
}
class elecCar extends car {
    drive(){
        return '전기로 갑니다.';
    }
}
class hybCar extends car{
    drive(){
        return '하이브리드로 갑니다.';
    }
}
class hydCar extends car{
    drive(){
        return '수소로 갑니다.';
    }
}
const car1 = new elecCar('테슬라', 2026);
console.log(car1);

const car2 = new hybCar('소나타', 2026);
console.log(car2);

const car3 = new hydCar('넥쏘', 2026);
console.log(car3);

//------------------------------------------------2 기능실행

console.log(widol1.dance());
console.log(widol1.name);

console.log(midol1.sing());
console.log(midol1.year);

// console.log(widol1.sing()); // 에러
// console.log(midol1.dance()); //에러

console.log(car1.drive());
console.log(car2.drive());
console.log(car3.drive());

//------------------------------------------------3 instanceof

const javascript = new IdolModel('프로그램', 2026);
console.log(javascript);
//IdolModel { name: '프로그램', year: 2026 }
console.log(javascript.name);//프로그램

//------------------------------4 instanceof

console.log(widol1 instanceof IdolModel); // true
console.log(widol1 instanceof FemaleIdolModel); //true
console.log(widol1 instanceof MaleIdolModel); //false
console.log(midol1 instanceof IdolModel); //true
console.log(midol1 instanceof FemaleIdolModel); //false
console.log(midol1 instanceof MaleIdolModel); //true
console.log(javascript instanceof IdolModel); // true
console.log(javascript instanceof FemaleIdolModel); //false
console.log(javascript instanceof MaleIdolModel); //false