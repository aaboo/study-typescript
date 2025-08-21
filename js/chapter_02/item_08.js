"use strict";
//p46~
//아이템 8. 타입 공간과 값 공간의 심벌 구하기
const Cylinder /*값*/ = (radius, height) => ({ radius, height });
/*
interface Cylinder와 const Cylinder는 이름은 같지만, 서로 아무런 관련이 없다.
상황에 따라서 Cylinder는 타입으로 쓰일 수도 있고, 값으로도 쓰일 수 있다.
 */
function calculateVolumn08(shape) {
    if (shape instanceof Cylinder) {
        //console.log(shape.radius);
        //                  ~~~~~~ : '{}' 형식에 'radius' 속성이 없습니다.              
    }
}
const v1_08 = 'string literal';
const v2_08 = 123;
//오브젝트 파라미터 타입 정의
function email1(options) {
    console.log(options);
}
/*
function email2({person, subject, body}){//구조분해할당
    console.log(person, subject, body);
}
function email3({person:string, subject:string, body:string}){ //--> 구조분해할당 타입에러 발생: 아래처럼 해야함
    console.log(person, subject, body);
}
*/
function email4({ person, subject, body }) {
    console.log(person, subject, body);
}
