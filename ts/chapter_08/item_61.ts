//p308
//아이템61. 의존성 관계에 따라 모듈 단위로 전환하기

/**
 * 마이그레이션 첫 단계는, 서드파티 모듈과 외부 API 호출에 대한 @types 를 추가하는 것이다.
 * 의존성 관계도의 아래에서부터 위로 올라가며 마이그레이션을 하면 된다. 첫 번째 모듈은 보통 유틸리티
   모듈이다. 의존성 관계도를 시각화하여 진행 과정을 추적하는 것이 좋다.
 * 이상한 설계를 발견하더라도 리팩터링을 하면 안된다. 마이그레이션 작업은 타입스크립트 전환에 집중해야
   하며, 나중의 리팩터링을 위해 목록을 만들어 두는 것이 좋다.
 * 타입스트립트로 전환하며 발견하게 되는 일반적인 오류들을 놏치지 않아야 한다. 타입 정보를 유지하기 위해
   필요에 따라 JSDoc 주석을 활용해야 할 수도 있다.
 */

/*
위의 요약 내용이 주요 포인트이며 몇 가지만 추가해 본다.
*/  
/* -------------------------------------------------------------
선언되지 않은 클래스 멤버

자바스크립트는 클래스 멤버 변수를 선언할 필요가 없지만, 타입스크립트에서는 명시적으로 선언해야 한다. 멤버
변수를 선언하지 않은 클래스가 있는 .js 파일을 .ts로 바꾸면, 참조하는 속성마다 오류가 발생한다.


class Gretting_61 {
    constructor(name){
                ~~~~ 'name' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
        this.greeting = 'Hello';
             ~~~~~~~~ 'Gretting_60' 형식에 'greeting' 속성이 없습니다.
        this.name = name;
    }
    greet(){
        return this.greeting +' '+ this.name;
                    ~~~~~~~~            ~~~~
                    'Gretting_60' 형식에 'greeting' 속성이 없습니다.
                                        'Gretting_60' 형식에 'name' 속성이 없습니다.
    }
}

위의 오류가 있는 코드위에 마우스를 가져다 데면, Quick Fix 기능이 나온다.
빠른 수정(Quick fix) 기능으로 간단히 해결할 수 있다. 

상황에 따라 여러가지 옵션이 나타나는데, 위의 예문은 아래의 것으로 빠른 수정하였다.

  - 사용량에서 매개 변수 형식 유추
  - 누락된 모든 맴버 선언 ( Add all missing members )
*/
class Gretting_61a {
    greeting: string;
    name: any;
    constructor(name: any){
        this.greeting = 'Hello';
        this.name = name;
    }
    greet(){
        return this.greeting +' '+ this.name;
    }
}
/*
greeting에 대한 타입은 string으로 정확히 추론되었지만, name 타입의 경우는 any로 채워졌다. 빠른 수정을
적용한 후에 속성을 훑어보고 any로 추론된 부분을 직접 수정해야 한다.

타입스크립트로 전환하려는 클래스가 너무 많은 속성을 가지고 있어서 충격을 받을지도 모른다. 
자바스크립트 코드를 타입스크립트로 전환하다 보면, 잘못된 설계를 발견하는 효과가 있다. 잘못된 설계를
발견했을 때, 잘못된 설계 그대로 타입스크립트로 전환하는 것은 납특하기 어려운 일이지만, 절대
리팩터링을 해서는 안된다. 개선할 부분을 기록해 두고, 타입스크립트 전환작업이 완료된 후에 생각하시라.
*/

/* -------------------------------------------------------------
타입이 바뀌는 값

다음 코드는 자바스크립트일 때는 문제가 없지만, 타입스크립트가 되는 순간 오류가 발생한다.


const state_61 = {};
state_61.name = 'New York'
         ~~~~ '{}' 형식에 'name' 속성이 없습니다.
state_61.capital = 'Albany';
         ~~~~~~~ '{}' 형식에 'capital' 속성이 없습니다.

한꺼번에 객체를 생성하면 간단히 오류를 해결할 수 있다. 자세한 내용은 아이템23에서 다루었다.
*/
const state_61a = {
    name: 'New York',
    capital: 'Albany'
} //정상
/*
한꺼번에 생성하기 곤란한 경우에는 임시 방편으로 타입 단언뭉을 사용할 수 있다. 
*/
interface State_61 {
    name: string;
    capital: string;
}
const state_61b = {} as State_61;
state_61b.name = 'New York'; //정상
state_61b.capital = 'Albany'; //정상
/*
당장은 마이그레이션이 중요하기 때문에 타입 단언문을 사용한 것이며, 마이그레이션이 완료된 후에는
아이템9를 참고하여 문제를 제대로 해결해야 한다.

한편, 자바스크립트 상태에서 JSDoc과 @ts-check를 사용해 타입 정보를 추가한 상태라면(아이템59), 
타입스크립트로 전환하는 순간 타입 정보가 '무효화'된다는 것을 주의해야 한다. 예를 들어, 다음 코드는
자바스크립트 상태에서 제대로 오류를 표시하고 있다.
*/

// // @ts-check
// /**
//  * @param {number} num
//  */
// function double_61(num){
//     return 2 * num;
// }
// double_61('trouble');
//            ~~~~~~~~ 'string' 형식의 인수는 'number' 형식의 매개 변수에 할당될 수 없습니다.


/*
그러나 @ts-check 를 삭제하여 타입스크립트로 전화하게 되면, @ts-check와 JSDoc은 더이상 작동하지 않는다. 
즉, double 함수의 매개변수 num의 타입은 any로 추론되어 버리고 만다.
*/

// /**
//  * @param {number}  num
//  */
// function double_61a(num){
//                     ~~~ 'num' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
//     return 2 * num;
// }
// double_61a('trouble');

/*
다행히 JSDoc 타입 정보를 타입스크립트 타입으로 전환해 주는 빠른 수정(Quick Fix) 기능이 있다.
double_61b에 마우스를 가져가면 Quick Fix의 아래 옵션으로 수정할 수 있겠다.

  - Annotation with type from JSDoc (JSDoc의 형식을 사용하여 주석 추가)

*/
/**
 * @param {number}  num
 */
function double_61b(num: number){
    return 2*num;
}
// double_61b('trouble');
//            ~~~~~~~~~ 'string' 형식의 인수는 'number' 형식의 매개 변수에 할당될 수 없습니다.
/*
이제 정상적으로 오류가 표시된다. 해당 오류는 noImplicitAny 설정을 통해 잡을 수도 있지만, 이미 존재하는
JSDoc의 타입 정보를 활용하는 것이 더 좋겠다.
*/