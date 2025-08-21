"use strict";
//p38~
//아이템 7. 타입이 값들의 집합이라고 생각하기
/*
- 타입을 값의 집합으로 생각하면 이해하기 편함. 집합의 유한(boolean 또는 리터럴 타입)하거나
  무한(number 또는 string)하다.
- 타입스크립트 타입은 엄격한 상속 관계가 아니라 겹쳐지는 잡합(벤 다이어그램)으로 표현된다.
  두 타입은 서로 서브타입이 아니면서도 겹쳐질 수 있다.
- 한 객체의 추가적인 속성이 타입 선언에 언급되지 않더라도 그 타입에 속할 수 있다.
- 타입 연산은 집합의 범위에 적용된다. A와 B의 인터섹션은 A의 범위와 B의 범위의 인터섹션이다.
  객체 타입에서는 A & B인 값이 A와 B의 속성을 모두 가짐을 의미한다.
- 'A는 B를 상속', 'A는 B에 할당 가능','A는 B의 서브타입', 'A는 B에 포함', 'B는 A의 부분집합'과 같은 의미
 */
const a = 'A'; //정상
//const c:AB = 'C'; //Type '"C"' is not assignable to type 'AB'
//정상
const ab = Math.random() < 0.5 ? 'A' : 'B';
const ab12 = ab; //AB는 AB12의 부분집합임.
const ps07 = {
    name: 'Alan Turing',
    birth: new Date('1912/06/23'),
    death: new Date('1954/06/07')
};
const ps07_2 = {
    name: "aaboo",
    birth: new Date("2024/12/04"),
    death: new Date("9999/12/31")
};
;
;
;
//아래 extends 키워드는 제네릭 타입에서 부분집합을 의미하기도 한다.
function getKey(val, key) { }
/*
여기서 <K>는 string을 확장하여 사용한다는 것으로
매개변수 에서 (key: K) 가 string을 확장한 것을 사용한다는 의미이다.
여기서 제네릭은 매개변수에 대한 형식을 순서없이 규정해주는 것으로 보인다.
*/
getKey({}, 'x'); //정상, 'x'는 string에 포함된다.
getKey({}, Math.random() < 0.5 ? 'a' : 'b'); //정상, 'a'|'b'는 string에 포함된다.
function sortBy(vals, key) {
    return vals;
}
/*
function sortBy의 <제네릭>값인 K와 T를 살펴보면
 - K extends keyof T와 T로 이렇게 두 개로 구분된다.
 - K extends keyof T의 선언으로 K는 T의 key값에 포함되어야만 한다.
 - T는 불특정형식의 값이 들어올 수 있다.

function sortBy의 (매개변수)를 살펴보면
 - vals:T[] //"불특정형식(T)"의 배열형
 - key:K //<K extends keyof T>로 인하여 "불특정형식(T)"의 key 값을 지칭함
*/
const pts = [{ x: 1, y: 1 }, { x: 2, y: 0 }];
sortBy(pts, 'x'); //정상, 'x'는 'x'|'y'에 포함됨 (즉 keyof T)
sortBy(pts, 'y'); //정상, 'y'는 'x'|'y'에 포함됨
sortBy(pts, Math.random() < 0.5 ? "x" : "y"); //정상, 'x'|'y'는 'x'|'y'에 포함됨
//sortBy(pts, 'z');
//            ~~~ : '"z"' 형식의 인수는 'keyof Point' 형식의 매개 변수에 할당될 수 없습니다.
//타입이 집합이라는 관점은 배열과 튜플의 관계 역시 명확하게 만든다. 예를 들면
const list = [1, 2];
//const tuple:[number, number] = list; //언뜻 tuple은 정상으로 여겨질 수 있으나 오류가 난다.
//      ~~~~~ : 'number[]' 형식은 '[number, number]' 형식에 할당할 수 없습니다.
//              대상에 2개 요소가 필요하지만, 소스에 더 적게 있을 수 있습니다.
/*
number[] 형식은 [number, number]의 부분 집합이 아니기 때문에 할당할 수 없다. 그 반대로하면 된다.
*/
const tuple = list; //정상
const triple = [1, 2, "3"];
const triple1 = triple; //정상
/*
Exclude는 적정한 타입스크립트 타입<string,number,Date 등>을 사용할 때만 유효하다
*/
