//p57
//아이템 10. 객체 래퍼 타입 피하기

/*
    typescript 기본 타입 : string, number, boolean, symbol, bigint, null, undefined
    javascript의 객체 래퍼를 타입으로 사용은 할 수 있다. 꼭! typascript 기본타입을 사용하도록 권장
*/

/* 
타입스크립트의 타입은 모두 소문자로 시작한다. Javascript 객체래퍼타입과 혼돈하지 말자
//타입스크립트 타입 <> Javascript 객체래퍼타입
    string <> String
    number <> Number
    boolean <> Boolean
    symbol <> Symbol
    bigint <> BigInt
 */

//실제로는 아래처럼 사용하지 마세요!!
const originalCharAt = String.prototype.charAt;
String.prototype.charAt = function(pos){
    console.log(this, "-", typeof this, "-", pos);
    return originalCharAt.call(this, pos); //primitive - string - 3
}
console.log("primitive".charAt(3)); //m

//String 객체의 특수성
console.log('"hello" === new String("hello")', "hello" === new String("hello")); //false
console.log('new String("hello") === new String("hello")', new String("hello") === new String("hello")); //false


//javascript String 객체 레퍼 타입과 typescript 타입인 string 타입과 스펠링이 비슷하므로 주의 필요!!
function getStringLen(foo: String){ //javascript String 객체 레퍼를 사용해도 오류발생 안함
    return foo.length;
}
console.log(getStringLen("hello")); //d5 (정상)
console.log(getStringLen(new String("hello"))); //5 (정상)

/* 
//javascript String 객체 레퍼를 사용해서 오류발생 예제
function isGreeting(phrase: String){
    return [
        'hello',
        'good day',
    ].includes(phrase); 
//             ~~~~~~ : 'String' 형식의 인수는 'string' 형식의 매개 변수에 할당될 수 없습니다.
//                      string'은(는) 기본 개체이지만 'String'은(는) 래퍼 개체입니다. 가능한 경우 'string'을(를) 사용하세요.ts(2345)
}
*/