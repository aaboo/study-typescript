"use strict";
//p198
//아이템37. 공식 명칭에는 상표를 붙이기
function calculateNorm_37(p) {
    return Math.sqrt(p.x * p.x + p.y * p.y);
}
calculateNorm_37({ x: 3, y: 4 }); //정상, 결과는 5
const vec3D_37 = { x: 3, y: 4, z: 1 };
calculateNorm_37(vec3D_37); //정상, 결과는 동일하게 5
function vec2D_37a(x, y) {
    return { x, y, _brand: '2d' };
}
function calculateNorm_37a(p) {
    return Math.sqrt(p.x * p.x + p.y + p.y); //기존과 동일
}
calculateNorm_37a(vec2D_37a(3, 4)); //정상, 5를 반환
const vec3D_37a = { x: 3, y: 4, z: 1 };
function listAbsolutePath_37(path) {
    // ...
}
function isAbsolutePath_37(path) {
    return path.startsWith('/');
}
/*
string 타입이면서 _brand 속성을 가지는 객체를 만들 수는 없다.
AbsolutePath는 온전히 타입 시스템의 영역이다.

만약 path 값이 절대 경로와 상대경로 둘 다 될 수 있다면, 타입을 정제해 주는 타입 가드를 사용해서
오류를 방지할 수 있다.
*/
function f(path) {
    if (isAbsolutePath_37(path)) {
        listAbsolutePath_37(path);
    }
    /*
    listAbsolutePath_37(path);
                        ~~~~
                        'string' 형식은 '{ _brand: "abs"; }' 형식에 할당할 수 없습니다.
    */
}
/*
if 체크로 타입을 정제하는 방식은 매개변수 path가 절대 경로인지 또는 상대경로인지에 따라 분기하기 때문에
분기하는 이유를 주석으로 붙이기에도 좋다. 단, 주석이 오류를 방지해 주는 것은 아니라는 점은 주의해야 하겠다.
반면, 로직을 분기하는 대신 오류가 발생한 곳에 path as AbsolutePath_37을 사용해서 오류를 제거할 수도
있지만 단언문은 지양해야 한다. 단언문을 쓰지 않고 AbsolutePath_37 타입을 매개변수로 받거나 타입이 맞는지
체크하는 것뿐이다.

상표기법은 타입 시스템 내에서 표현할 수 없는 수많은 속성들을 모델링하는 데 사용되기도 한다. 예를 들어,
목록에서 한 요소를 찾기 위해 이진 검색을 하는 경우를 보겠다.
*/
function binarySearch_37(xs, x) {
    let low = 0, high = xs.length - 1;
    while (high >= low) {
        const mid = low + Math.floor((high - low) / 2);
        const v = xs[mid];
        if (v === x)
            return true;
        [low, high] = x > v ? [mid + 1, high] : [low, mid - 1];
    }
    return false;
}
function isSorted_37(xs) {
    for (let i = 1; i < xs.length; i++) {
        if (xs[i] < xs[i - 1]) {
            return false;
        }
    }
    return true;
}
function binarySearch_37a(xs, x) {
    if (!isSorted_37(xs))
        return false;
    // ...
    return true;
}
const meters_37 = (m) => m;
const seconds_37 = (m) => m;
const oneKm_37 = meters_37(1000); //타입이 Meters_37
const oneMin_37 = seconds_37(60); //타입이 Seconds_37
/*
number 타입에 상표를 붙여도 산술 연산 후에는 상표가 없어지기 때문에 실제로 사용하기에는 무리가 없다.
*/
const tenKm_37 = oneKm_37 * 10; //타입이 number;
const v_37 = tenKm_37 / oneMin_37; //타입이 number;
const tenKm_37a = oneKm_37 * 10; //타입이 Meters_37;
const v_37a = tenKm_37 / oneMin_37; //타입이 Seconds_37;
