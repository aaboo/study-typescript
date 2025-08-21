//p209
//아이템40. 함수 안으로 타입 단언문 감추기

/**
 * 타입 선언문은 일반적으로 타입을 위험하게 만들지만 상황에 따라 필요하기도 하고 현실적인 해결책이
   되기도 한다. 불가피하게 사용해야 한다면, 정확안 정의를 가지는 함수 안으로 숨기도록 하자
 */

/*
이번 아이템에 대한 책의 설명이 난해하기 때문에, ChatGPT의 설명으로 대처하겠다.
*/

/*
1. 타입 단언이란?

타입 단언(Assertion)은 개발자가 타입스크립트에게 "이 값은 내가 보장할 테니 이 타입으로 간주해!"라고
선언하는 방식이다.
타입스크립트는 개발자의 단언을 믿고 타입 체크를 건너뛴다.
*/
const value_40:any = "hello";
const strLength_40:number = (value_40 as string).length; //"value는 string이다!"라고 단언
/*
2. 문제점: 코드 중복과 안전성 저하

타입 단언을 반복적으로 사용하면 코드가 지저분해지고, 안전성도 떨어질 수 있다.
예를 들어:
*/
function processValue_40(value:any){
    console.log((value as string).toUpperCase());
    console.log((value as string).length);
    console.log((value as string).charAt(0));
}
/*
  - 코드 중복: "value as string" 이 반복적으로 등장한다.
  - 안전성 저하: "value"가 실제로 문자열이 아닐 경우 런타임에 오류가 발생한다.
*/
/*
3. 해결책: 함수 안으로 감추기

타입 단언을 함수 내부로 감추면, 중복을 없애고 안전성을 강화할 수 있다.

예제 1: 타입 단언 감추기
*/
function assertIsString_40(value:any):string{
    if(typeof value !== "string"){
        throw new Error("값이 문자열이 아닙니다.");
    }
    return value;
}
function processValue_40a(value:any){
    const str = assertIsString_40(value); //타입 댠언과 검증을 한번에 처리
    console.log(str.toUpperCase());
    console.log(str.length);
    console.log(str.charAt(0));
}
/*
  - assertIsString 함수로 타입 단언과 런타임 검증을 한 곳에 모아두었다.
  - 함수 내부에서 타입을 보장받기 때문에 value as string을 반복할 필요가 없다.
*/
/*
예제 2: 유틸리티 함수로 타입 감추기
*/
function asString_40(value:any):string{
    return value as string;
}
function processValue_40b(value:any){
    const str = asString_40(value); //단순히 타입 단언만 수행
    console.log(str.toUpperCase());
}
/*
  - 검증이 필요 없을 때도, asString_40 처럼 단언 로직을 함수로 감추면 코드 가독성이 좋아진다.
*/
/*
4. 장점
  * 가독성: 중복 제거로 코드가 더 간결하고 읽기 쉬워진다.
  * 유지보수성: 타입 단언이 변경되더라도 당언 함수를 수정하면 되므로 유지보수가 용이하다.
  * 안정성: 검증과 타입 단언을 함께 수행하면 런타임 오류를 줄일 수 있다.

요약:
  타입 단언문을 "함수 안으로 감추기"는 중복 제거와 코드 안정성을 높이는 데 유용한 기법이다.
  단순히 타입을 단언하거나, 필요한 경우 타입 검증을 포함하는 함수로 추출하여 사용하면 된다.
*/