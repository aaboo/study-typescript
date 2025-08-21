"use strict";
//p28
//아이템4. 구조적 타이핑에 익숙해지기
function printPoint_04(p) {
    console.log(`x: ${p.x}, y: ${p.y}`);
}
// 타입이 같지 않아도 구조가 일치하면 호환 가능
const myPoint_04 = { x: 10, y: 20, z: 30 }; // z는 추가적인 프로퍼티
printPoint_04(myPoint_04); // 정상 작동: { x, y } 구조가 Point와 일치함
/*
   2. 구조가 다르면 오류
*/
const invalidPoint_04 = { x: 10 }; // y가 없음
/*
printPoint(invalidPoint);
           ~~~~~~~~~~~~
           //Property 'y' is missing in type '{ x: number; }' but required in type 'Point'.
*/
/*
   구조적 타이핑 vs 명목적 타이핑
   명목적 타이핑(Nominal Typing)은 타입 이름으로 타입 호환성을 판단합니다. 예를 들어, Java나 C#에서 동일한 구조를 가지더라도 타입 이름이 다르면 호환되지 않습니다.
   
   타입스크립트의 구조적 타이핑은 이런 명목적 타이핑과 다르게 동작합니다.
   
   예제: 명목적 타이핑이 아닌 구조적 타이핑
*/
class Rectangle_04 {
    constructor() {
        this.width = 0;
        this.height = 0;
    }
}
class Box_04 {
    constructor() {
        this.width = 0;
        this.height = 0;
    }
}
const r_04 = new Box_04(); // 타입 호환 가능
const person = { name: "John" };
const animal = person; // 구조가 동일하므로 호환 가능
function addNumbers_04(a, b) {
    return a + b;
}
const add = addNumbers_04; // 함수 구조가 동일하므로 호환 가능
/*
   3. 제너릭
   구조적 타이핑은 제너릭과 함께 사용될 때도 유용합니다.
*/
function log_04(value) {
    console.log(value);
}
const value_04 = { name: "Alice", age: 25 };
log_04(value_04); // 구조적 타입에 의해 어떤 객체든 허용
/*
   장점
   유연성: 타입 이름보다 객체의 구조에 집중하여 재사용성과 확장성을 높입니다.
   간결성: 불필요한 타입 정의를 줄이고, 실제 데이터 구조와 잘 맞습니다.
   주의점
   추가 프로퍼티 검사
   
   함수 호출 시 초과 프로퍼티가 존재해도 문제없이 작동하지만, 리터럴 객체를 직접 사용할 때는 오류가
   발생할 수 있습니다.
*/
const point_04 = { x: 10, y: 20, z: 30 };
printPoint_04(point_04); // 정상   
/*
백터의 길이를 계산하는 함수는 다음과 같다.
*/
function calculateLength_04(v) {
    return Math.sqrt(v.x * v.x + v.y * v.y);
}
/*
NamedVector_04는 number 타입의 x와 y속성이 있기 때문에 calculateLength 함수로 호출 가능하다.
타입스크립트는 다음 코드를 이해할 수 있을 정도로 충분히 영리하다.
*/
const v_04 = { x: 3, y: 4, name: 'Zee' };
calculateLength_04(v_04); //정상, 결과는 5
/*
그리고 벡터의 길이를 1로 만드는 정규화 함수를 작성한다.
*/
function normalize_04(v) {
    const length = calculateLength_04(v);
    return {
        x: v.x / length,
        y: v.y / length,
        z: v.z / length
    };
}
/*
그러나 이 함수는 1보다 조금 더 긴(1.41) 길이를 가진 결과를 출력할 것이다.
*/
normalize_04({ x: 3, y: 4, z: 5 });
//결과: {x:0.6, y:0.8, z:1}
/*
타입스크립트가 오류를 잡지 못한 이유를 보자.

calculateLength_04는 2D 벡터를 기반으로 연산하는데, 버그로 인해 normalize_04가 3D 벡터로 연산되었다.
z가 정규화에서 무시된 것이다.

그런데 타입 체커가 이 문제를 잡아내지 못했다. calculateLength_04를 호출하면, 구조적 타이핑 관점에서
x와 y가 있어서 Vector2D와 호환된다. 따라서 오류가 발생하지 않았고, 타입체커가 문제로 인식하지 않았다.
(이런 경우를 오류로 처리하기 위한 설정이 존재한다. 아이템37에서 자세히 다룬다.)

함수를 작성할 때, 호출에 사용되는 매개변수의 속성들이 매개변수의 타입에 선언되 속성만을 가질 거라
생각하기 쉽다. 이러한 타입은 '봉인된(sealed)' 또는 '정확한(precise)' 타입이라고 불리며, 타입스크립트
타입 시스템에서는 표현할 수 없다. 좋든 싫든 타입은 '열려(open)'있다.

(옮긴이) 타입이 열려있다는 것은, 타입의 확장에 열려 있다는 의미이다. 즉 타입에 선언되 속성 외에 임의의
속성을 추가하더라도, 오류가 발생하지 않는다는 것이다. 예를 들어, 고양이라는 타입에 크기 속성을 추가하여
'작은 고양이'가 되어도 고양이라는 사실은 변하지 않는다. 그래도 이해가 어렵다면 아이템7을 참고하길 바란다.

이러한 특성 때문에 가끔 당황스러운 결과가 발생한다.
*/
function calculateLength_04a(v) {
    let length = 0;
    for (const axis of Object.keys(v)) {
        /*
        const coord = v[axis];
                      ~~~~~~~
                      'string' 형식의 식을 'Vector3D_04' 인덱스 형식에 사용할 수 없으므로
                      요소에 암시적으로 'any' 형식이 있습니다.
        length += Math.abs(coord);
        */
    }
}
/*
오류를 납득하기 어렵다. axis는 Vector3D_04 타입인 v의 키 중 하나이기 때문에 x, y, z 중 하나여야 한다.
그리고 Vector3D_04에 따르면, 이들은 모두 number이므로 coord의 타입이 number가 되어야 할 것으로 예상된다.

그러나 사실은 타입스크립트가 오류를 정확히 찾아낸 것이 맞다. 앞에 Vector3D_04는 봉인(다른 속성이 없다)
되었다고 가정했다. 그런데 다음 코드처럼 작성할 수도 있다.
*/
const vec3D_04 = { x: 3, y: 4, z: 1, address: '123 Broadway' };
calculateLength_04a(vec3D_04); //정상, NaN을 반환한다.
/*
v는 어떤 속성이든 가질 수 있기 때문에, axis의 타입은 string이 될 수도 있다. 그러므로 앞서 본 것처럼
타입스크립트는 v[axis]가 어떤 속성이 될지 알 수 없기 때문에 number라고 확정할 수 없다. 정확한 타입으로
객체를 순회하는 것은 까다로운 문제이다. 이 주제는 아이템54에서 다시 다루겠지만, 이번 경우는 결론을
말하자면 루프보다는 모든 속성을 각각 더하는 구현이 낫다.
*/
function calculateLengthL1_04(v) {
    return Math.abs(v.x) + Math.abs(v.y) + Math.abs(v.z);
}
/*
구조적 타이핑은 클래스와 관련된 할당문에서도 당황스러운 결과를 보여 준다.
*/
class C_04 {
    constructor(foo) {
        this.foo = foo;
    }
}
const c_04 = new C_04('instance of C_04');
const d_04 = { foo: 'Object literal' }; //정상
function getAuthors_04a(database) {
    const authorRows = database.runQuery(`SELECT FIRST, LAST FROM AUTHORS`);
    return authorRows.map(row => ({ first: row[0], last: row[1] }));
}
/*
runQuery 메서드가 있기 때문에 실제 환경에서도 getAuthors_04에 PostgresDB를 사용할 수 있다. 구조적
타이핑 덕분에, PostgresDB가 DB_04 인터페이스를 구현하는지 명확히 선언할 필요가 없다. 타입스크립트는
그렇게 동작할 것이라는 것을 알아챈다.

테스트를 작성할 때, 더 간단한 객체를 매개변수로 사용할 수도 있다.
*/
function test_04(title, callback) { }
;
function expect_04(authors) {
    return {
        result: authors,
        toEqual: function (list) { }
    };
}
function toEqual(list) { }
test_04('getAuthors', () => {
    const authors = getAuthors_04a({
        runQuery(sql) {
            return [['Toni', 'Morrison'], ['Maya', 'Angelou']];
        }
    });
    expect_04(authors).toEqual([
        ['Toni', 'Morrison'],
        ['Maya', 'Angelou']
    ]);
});
/*
타입스크립트는 테스트 DB가 해당 인터페이스를 충족하는지 확인한다. 그리고 테스트 코드에는 실제
환경의 데이터베이스에 대한 정보가 불필요하다. 심지어 모킹 라이브러리도 필요 없다. 추상화(DB_04)를
함으로써, 로직과 테스트를 즉정한 구현(PostgresDB)으로부터 분리한 것이다.

테스트 이외에 구조적 타이핑의 또 다른 장점은 라이브러리 간의 의존성을 완벽히 분리할 수 있다는 것이다.
이 내용은 아이템51에서 더 자세히 다룬다.
*/ 
