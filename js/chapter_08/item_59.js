"use strict";
//p300
//아이템59. 타입스크립트 도입 전에 @ts-check와 JSDoc으로 시험해 보기
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/**
 * 파일 상단에 @ts-check 를 추가하면 자바스크립트에서도 타입 체크를 수행할 수 있다.
 * 전역 선언과 서드파티 라이브러리의 타입 선언을 추가하는 방법을 익히자
 * JSDoc 주석을 잘 활용하면 자바스크립트 상태에서도 타입 단언과 타입 추론을 할 수 있다.
 * JSDoc 주석은 중간 단계이기 때문에 너무 공들일 필요는 없다. 최종 목표는 .ts로 된 타입스크립트 코드임을
   명심하자
 */
/*
본격적으로 타입스크립트로 전환하기(아이템60)에 앞서, `// @ts-check` 지시자를 사용하면 타입스크립트 전환시에
어떤 문제가 발생하는지 미리 시험해 볼 수 있다. @ts-check 지시자를 사용하여 타입 체커가 파일을 분석하고,
발견된 오류를 보고하도록 지시한다. 그러나 @ts-check 지시자는 매우 느슨한 수준으로 타입 체크를 수행하는데,
심지어 noImplicitAny 설정을 해제한 것보다 헐거운 체크를 수행한다는 점을 중ㅢ해야 한다(아이템2).

TypeScript가 없는 환경에서 // @ts-check 지시자를 사용한다.이번 장에서는 테스트 위해서
** ./item_59a.js ** 에서 직접 확인해 보자

// @ts-check 지시자 사용법이다.

    // @ts-check
    const person_59 = { first: 'Grace', last: 'Hopper'};
    person_59.first * 2;
    ~~~~~~~~~~~~~~~
    산술 연산 오른쪽은 'any', 'number', 'bigint' 또는 열거형 형식이어야 합니다.

person_59.first 의 타입은 string으로 추론되고, person_59.first * 2 는 타입 불일치 오류가 되었다.

@ts-check 지시자를 사용하면 타입 불일치나 함수의 매개변수 개수 불일치 같은 간단한 오류 외에도,
다음에 소개하는 몇 가지 의미 있는 오류들을 차ㅈ아낼 수 있다.
*/
/* -------------------------------------------------------------
선언되지 않은 전역변수

// @ts-check
console.log(user_49.firstName);
            ~~~~~~~
            'user_49' 이름을 찾을 수 없습니다.
            
user가 선언되지 않았기 때문에 위와 같은 오류가 발생하지만. /types/types_59.d.ts 파일에
user를 declare 해주면 오류가 사라진다.
*/
// @ts-check
/// <reference path="../../types/types_59.d.ts"/>
console.log(user_59.firstName); //정상
/*
/types/types_59.d.ts 파일은 프로젝트 타입 선언의 초석이 되는 중요한 파일로 활용하자.
*/
/* -------------------------------------------------------------
알 수 없는 라이브러리

    // @ts-check
    $('#graph').style({width:'100px', height:'100px'});
    ~
    '$' 이름을 찾을 수 없습니다.
    jQuery의 형식 정의를 설치하려는 경우 'npm i --save-dev @types/jquery'를 시도합니다.

    $ npm install --save-dev @types/jquery


    $('#graph').style({width:'100px', height:'100px'});
                ~~~~~
                'JQuery<HTMLElement>' 형식에 'style' 속성이 없습니다.

                
    $('#graph').css({width:'100px', height:'100px'}); //정상
*/
/* -------------------------------------------------------------
DOM 문제

웹브라우저에서 동작하는 코드라면, 타입스크립트는 DOM 엘리먼트 관련된 부분에 수많은 오류를 표시하게 된다.

    // @ts-check
    const ageEl_59 = document.getElementById('age');
    ageEl_59.value = '12';
    ~~~~~
    'HTMLElement' 형식에 'value' 속성이 없습니다.

    
HTMLInputElement 타입에는 value 속성이 있지만, document.getElementById는 더 상위 개념인 HTMLElement 타입을
반환하는 것이 오류의 원인이다(아이템55). 만약 #age 엘리먼트가 확실히 input 엘리먼트라는 것을 알고 있다면
타입 단언문을 사용해야 한다(아이템9). 그러나 앞의 코드는 자바스크립트 파일이므로 타입스크립트 단언문
as HTMLInputElement 를 쓸 수 없다. 대신 JSDoc을 사용하여 타입 단언을 대체할 수 있다.
*/
// @ts-check
// const ageEl_59a = /** @type {HTMLInputElement} */ (document.getElementById('age'));
// ageEl_59a.value = '12';
// ~~~~~~~~~
// 'ageEl_59a'은(는) 'null'일 수 있습니다.
const ageEl_59b = document.getElementById('age');
// ageEl_59b!.value = '12';
//            ~~~~~
//            'HTMLElement' 형식에 'value' 속성이 없습니다.
ageEl_59b.value = '12'; //정상
const ageEl_59c = document.getElementById('age');
ageEl_59c.value = '12';
/* -------------------------------------------------------------
부정확한 JSDoc

프로젝트에 이미 JSDoc 스타일의 주석을 사용 중이었다면, @ts-check 지시자를 설정하는 순간부터 기존 주석에
타입 체크가 동작하게 되고 갑자기 수많은 오류가 발생하게 된다. 이때는 당황하지 말고 차근차근 타입 정보를
추가해 나가면 된다.

다음 예제에서는 @ts-check 지시자를 설정하는 순간 두 개의 오류가 발생한다.
*/
// // @ts-check
// /**
//  * 엘리먼트의 크기(픽셀 단위)를 가져 온다.
//  * @param {Node} el 해당 엘리먼트
//  * @return {{w: number, h: number}} 크기
//  */
// //function getSize_59(el){ //오류나서 아래처럼 변경
// function getSize_59a(/** @type {HTMLInputElement} */ el){
//     const bounds = el.getBoundingClientRect();
//     // return {width: bounds.width, height: bounds.height};
//     //         ~~~~~
//     //         개체 리터럴은 알려진 속성만 지정할 수 있으며 '{ w: number; h: number; }' 형식에 'width'이(가) 없습니다.
//     return {w: bounds.width, h: bounds.height}
// }
/*
첫 번째 오류는 DOM 타입 불일치로 발생했다. getBoundingClientRect()는 Node가 아니라 Element에 정의되어 있기
때문에 @param 태그를 Node에서 Element로 수정해야 한다. 두 번째 오류는 @return 태그에 명시된 타입과 실제
반환 타입이 맞지 않아서 발생했다. 코드만 봐서는 @return 태그와 반환 타입 중 어디가 잘못된 것인지
확신할 수 없지만, 프로젝트 전체를 예상해 보면 width와 height가 일반적으로 사용되는 이름이기 때문에
@return 태그를 수정하는 것이 올바른 방향일 것이다.

JSDoc 관련된 오류를 모두 수정했다면, 다음 차례로 JSDoc을 활용하여 타입 정보를 점진적으로 추가할 수 있다.
타입스크립트 언어 서비스는 타입을 추론해서 JSDoc을 자동으로 생성해 준다(./item_59a.js 참조).
*/
// @ts-check
// function double_59(val){
//                    ~~~
//                    'val' 매개 변수는 암시적으로 'any' 형식이지만,
//                    사용량에서 더 나은 형식을 유추할 수 있습니다.
//     return 2 * val;
// }
//빠른 수정(Quick Fix)을 실행하면 다음처럼 타입 정보가 JSDoc 주석으로 생성된다.
// // @ts-check
// /**
//  * @param {number} val
//  */
// function double_59b(val){
//     return 2 * val;
// }
/*
Quick Fix 기능은 타입 정보를 빠르게 추가할 수 있기 때문에 유용하지만, 잘 동작하지 않을 경우도 있다고 한다.
그럴 경우 @ts-ignore를 사용할 수도 있다.
*/
// //@ts-check
// function loadData(data) {
//                   ~~~~    
//     data.files.forEach(async file=>{
//                              ~~~~    
//         // ...
//     })
// }
// @ts-check
// @ts-ignore
function loadData(data) {
    // @ts-ignore
    data.files.forEach((file) => __awaiter(this, void 0, void 0, function* () {
        // ...
    }));
}
