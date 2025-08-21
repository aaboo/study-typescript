"use strict";
//p75
//아이템 14. 타입 연산과 제너릭 사용으로 반복(중복) 줄이기
/**
 * DRY(don't repeat yourself) 원칙을 타입에도 최대한 적용해라
 * 타입에 이름을 붙여서 반복을 피해야 한다. extends를 사용해서
    인터페이스 필드의 반복을 피해라
 * 타입들 간의 매핑을 위해 타입스크립트가 제공한 도구들을 익히자(keyof, typeof)
 * 제너릭 타입은 타입을 위한 함수와 같다. 타입을 반복하는 대신
    제너릭 타입을 사용하여 타입들 간에 매핑을 하는 것이 좋다.
    제너릭 타입을 제한하려면 extends 를 사용하면 된다.
 * 표준 라이브러리에 정의된 Pick, Partial, ReturnType 에 대한 사용법을 익히자.
 */
//비슷한 코드를 반복해 봅니다.
console.log('Cylinder 1 x 1', 'Surface area:', 6.283185 * 1 * 1 + 6.283185 * 1 * 1, 'Volume:', 3.14159 * 1 * 1 * 1);
console.log('Cylinder 1 x 2', 'Surface area:', 6.283185 * 1 * 1 + 6.283185 * 2 * 1, 'Volume:', 3.14159 * 1 * 2 * 1);
console.log('Cylinder 2 x 1', 'Surface area:', 6.283185 * 2 * 1 + 6.283185 * 2 * 1, 'Volume:', 3.14159 * 2 * 2 * 1);
//반복을 제거해 코드를 개선해 봅시다.
const surfaceArea_14 = (r, h) => 2 * Math.PI * r * (r + h);
const volume_14 = (r, h) => Math.PI * r * r * h;
for (const [r, h] of [[1, 1], [1, 2], [2, 1]]) {
    console.log(`Cylinder ${r} x ${h}`, `Surface area: ${surfaceArea_14(r, h)}`, `Volumn: ${volume_14(r, h)}`);
}
//다음 예제의 거리 계산 함수에는 타입이 반복적으로 등장한다.
function distance_14a(a, b) {
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
}
function distance_14b(a, b) { }
class UIWidget14 {
    constructor(init) { }
    update(options) { }
}
//타입이 "width"|"height"|"color"|"label"
//매핑된 타입([k in keyof Options_14a])은 순회하며 Options 내 k 값에 해당하는
//속성이 있는지 찾는다. ?는 각 속성을 선택적으로(필수가 아니어도 되도록) 만든다.
//이 패턴 역시 아주 일반적이며 표준 라이브러리에 Partial 이라고 정의되어 있다.
class UIWidget_14a {
    constructor(init) { }
    update(options) { }
}
//값의 형태에 해당하는 타입을 정의하고 싶을 때도 있다.
const INIT_OPTIONS_14 = {
    width: 640,
    height: 480,
    color: '#00FF00',
    label: 'VGA'
};
//이 코드는 javascript의 런타임 연산자 typeof를 사용한 것처럼 보이지만
//실제로는 typescript에서 연산되며 훨씬 더 정확한 타입을 만든다.
//이와 같이 값으로부터 타입을 만들 때는 순서를 주의해야 한다.
//함수나 메서드에게도 적용할 수 있다.
function getUserInfo_14(userId) {
    let name, age, height, weight, favoriteColor;
    //...
    return {
        userId,
        name,
        age,
        height,
        weight,
        favoriteColor
    };
}
//DancingDuo_14의 제너릭에서 T extends Name_14, 결국 T는 Name_14 타입확장이다.
//이는 제너릭을 확장할 때 사용하는 기법인데, 특성을 살펴보자. 
const couple1_14 = [
    { first: 'Fred', last: 'Asaire' },
    { first: 'Ginger', last: 'Rogers' }
]; //정상
//하지만 아래처럼 제너릭을 사용하지 않을 경우 오류가 발생한다.
/*
    const couple2_14:DancingDuo_14<{first:string}> = [
    //                             ~~~~~~~~~~~~~~
                //'{ first: string; }' 형식이 'Name_14' 제약 조건을 만족하지 않습니다.
                //'last' 속성이 '{ first: string; }' 형식에 없지만 'Name_14' 형식에서 필수입니다.ts(2344)
        {first:'Sonny'},
        {first:'Cher'}
    ]; //오류
 */
//{first:string}은 Name_14를 extends 하지 않기 때문에 오류가 발생한다.
//함수를 변수화하여 사용할 때도 제너릭에 영향을 받는다.
const dancingDuo = (x) => x;
//파라미터 타입에 Name14 확장버전인 T를 x라는 파라미터명으로 받아서 x를 반환한다.
const couple3_14 = dancingDuo([
    { first: 'Fred', last: 'Asaire' },
    { first: 'Ginger', last: 'Rogers' }
]); //정상
/*
    type FirstMiddle = Pick_14b<Name_14, 'first'|'middle'>; //오류
    //                                    ~~~~~~~~~~~~~~~~
    '"first" | "middle"' 형식이 'keyof Name_14' 제약 조건을 만족하지 않습니다.
    '"middle"' 형식은 'keyof Name_14' 형식에 할당할 수 없습니다.ts(2344)
 */ 
