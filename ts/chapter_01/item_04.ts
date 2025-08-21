//p28
//아이템4. 구조적 타이핑에 익숙해지기

/**
 * 자바스크립트가 덕타이핑(duck typing) 기반이고 타입스크립트가 이를 모델링하기 위해 구조적 타이핑으르
   사용함을 이해해야 한다. 어떤 인터페이스에 할당 가능한 값이라면 타입 선언에 명시적으로 나열된 속성들을
   가지고 있을 거다. 타입은 '봉인'되어 있지 않다.
 * 클래스 역시 구조적 타이핑 규칙을 따른다는 것을 명심해야 한다. 클래스의 인스턴스가 예상과 다를 수 있다.
 * 구조적 타이핑을 사용하면 유닛 테스팅을 손쉽게 할 수 있다.
 */

//ChatGPT 로 부터 내용을 발췌하였다.(이해가 훨씬 쉬움)

/*
타입스크립트의 구조적 타이핑 (Structural Typing)
타입스크립트에서 구조적 타이핑은 객체의 **구조(프로퍼티와 메서드)**를 기준으로 타입 호환성을 결정하는
시스템입니다. 이는 **덕 타이핑(Duck Typing)**과 유사한 개념으로, 객체가 특정 구조를 가지면 해당 타입으로
간주됩니다.
   
   핵심 개념

   타입 간의 호환성은 이름(name)이 아니라 **구조(구성 요소)**에 의해 결정됩니다.
   타입이 동일한 프로퍼티와 메서드를 가지면, 다른 이름의 타입이라도 서로 호환됩니다.
   예제: 구조적 타이핑

   1. 타입 호환성
*/
   interface Point_04 {
     x: number;
     y: number;
   }
   
   function printPoint_04(p: Point_04) {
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
     width: number = 0;
     height: number = 0;
   }
   
   class Box_04 {
     width: number = 0;
     height: number = 0;
   }
   
   const r_04: Rectangle_04 = new Box_04(); // 타입 호환 가능
/*
   두 클래스가 이름은 다르지만 구조가 동일하므로 호환됩니다.
   
   구조적 타이핑의 활용
   1. 인터페이스와 타입 별칭
*/
   interface Animal_04 {
     name: string;
   }
   
   interface Human_04 {
     name: string;
   }
   
   const person: Human_04 = { name: "John" };
   const animal: Animal_04 = person; // 구조가 동일하므로 호환 가능
/*
   2. 함수 타입
   함수의 매개변수나 반환 타입에서도 구조적 타이핑이 적용됩니다.
*/
   type AddFunction_04 = (a: number, b: number) => number;
   
   function addNumbers_04(a: number, b: number): number {
     return a + b;
   }
   
   const add: AddFunction_04 = addNumbers_04; // 함수 구조가 동일하므로 호환 가능
/*
   3. 제너릭
   구조적 타이핑은 제너릭과 함께 사용될 때도 유용합니다.
*/
   function log_04<T>(value: T): void {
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
   printPoint_04({ x: 10, y: 20, z: 30 }); 
                                 ~
                                Object literal may only specify known properties.
   */
/*
   해결: 객체를 변수에 저장하거나, 타입 단언을 사용합니다.
   과도한 유연성
   
   구조가 동일하다면 의도하지 않은 타입 간 호환성이 발생할 수 있습니다. 이는 런타임 오류로 이어질 
   가능성이 있습니다.

   결론
   타입스크립트의 구조적 타이핑은 객체와 함수의 구조를 기준으로 타입 호환성을 판단하며, 명목적 타이핑에 
   비해 더 유연합니다. 이를 통해 코드 재사용성이 높아지고, 타입스크립트의 강력한 타입 시스템을 더 쉽게 활용할 수 있습니다.
*/



//------------------여기서부터 아래는 책의 내용인데, 설명이 간결하지 못하다. ----------------------


/*
(옮긴이) 덕타이핑이란, vanila script와 같이 타입을 동적으로 변동할 수 있도록 하는 특성으로, 
"만약 어떤 새가 오리처럼 걷고, 헤엄치고, 꽥꽥거리는 소리를 낸다면 나는 그 새를 오리라고 부를 것이다"라는
말에서 유래 되었다.
*/

/*
물리 라이브러리와 2D 벡터 타입을 다루는 경우를 보자
*/
interface Vector2D_04 {
    x:number;
    y:number;
}
/*
백터의 길이를 계산하는 함수는 다음과 같다.
*/
function calculateLength_04(v:Vector2D_04){
    return Math.sqrt(v.x*v.x + v.y*v.y);
}
/*
이제 이름이 들어간 벡터를 추가한다.
*/
interface NamedVector_04 {
    name:string;
    x:number;
    y:number;
}
/*
NamedVector_04는 number 타입의 x와 y속성이 있기 때문에 calculateLength 함수로 호출 가능하다. 
타입스크립트는 다음 코드를 이해할 수 있을 정도로 충분히 영리하다.
*/
const v_04:NamedVector_04 = {x:3, y:4, name:'Zee'};
calculateLength_04(v_04); //정상, 결과는 5
/*
흥미로운 점은 Vector2D_04와 NamedVector_04의 관계를 전혀 선언하지 않았다는 것이다. 그리고
NamedVector_04를 위한 별도의 calculateLength_04를 구현할 필요도 없었다. 타입스크립트 타입 시스템은
자바스크립트의 런타임 동작을 모델링 한다.(아이템1). NamedVector_04의 구조가 Vector2D_04와 호환되기
때문에 calculateLength_04 호출이 가능하다. 여기서 '구조적 타이핑(structural typing)'이라는 용어가
사용된다.

구조적 타이핑 때문에 문제가 발생하기도 한다. 3D 벡터를 만들어 보겠다.
*/
interface Vector3D_04{
    x:number;
    y:number;
    z:number;
}
/*
그리고 벡터의 길이를 1로 만드는 정규화 함수를 작성한다.
*/
function normalize_04(v:Vector3D_04){
    const length = calculateLength_04(v);
    return {
        x: v.x / length,
        y: v.y / length,
        z: v.z / length
    }
}
/*
그러나 이 함수는 1보다 조금 더 긴(1.41) 길이를 가진 결과를 출력할 것이다.
*/
normalize_04({x:3, y:4, z:5})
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
function calculateLength_04a(v:Vector3D_04){
    let length = 0;
    for(const axis of Object.keys(v)){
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
const vec3D_04 = {x:3, y:4, z:1, address:'123 Broadway'};
calculateLength_04a(vec3D_04); //정상, NaN을 반환한다.
/*
v는 어떤 속성이든 가질 수 있기 때문에, axis의 타입은 string이 될 수도 있다. 그러므로 앞서 본 것처럼
타입스크립트는 v[axis]가 어떤 속성이 될지 알 수 없기 때문에 number라고 확정할 수 없다. 정확한 타입으로 
객체를 순회하는 것은 까다로운 문제이다. 이 주제는 아이템54에서 다시 다루겠지만, 이번 경우는 결론을
말하자면 루프보다는 모든 속성을 각각 더하는 구현이 낫다.
*/
function calculateLengthL1_04(v:Vector3D_04){
    return Math.abs(v.x) + Math.abs(v.y) + Math.abs(v.z);
}
/*
구조적 타이핑은 클래스와 관련된 할당문에서도 당황스러운 결과를 보여 준다.
*/
class C_04{
    foo:string;
    constructor(foo:string){
        this.foo = foo;
    }
}
const c_04 = new C_04('instance of C_04');
const d_04:C_04 = {foo:'Object literal' }; //정상
/*
d_04가 C_04타입에 할당되는 이유를 ㅇ라아보겠다. d_04는 string 타입의 foo 속성을 가진다. 게다가
하나의 매개변수(보통은 매개변수 없이 호출되지만)로 호출이 되는 생성자(Object.prototype으로부터 비롯된)를
가진다. 그래서 구조적으로는 필요한 속성과 생성자가 존재하기 때문에 문제가 없다. 만약 C_04의 생성자에
단순 할당이 아닌 연산 로직이 존재한다면, d_04의 경우는 생성자를 실행하지 않으므로 문제가 발생하게 된다.
이러한 부분이 C_04타입의 매개변수를 선언하여 C_04 또는 서브클래스임을 보장하는 C++이나 자바 같은 언어와
매우 다른 특징이다.

테스트를 작성할 때는 구조적 타이핑이 유리하다. 데이터베이스에 쿼리(query)하고 결과를 처리하는 함수를
가정해 보겠다.
*/
interface Author_04 {
    first:string;
    last:string;
}
/*
function getAuthors_04(database: PostgresDB):Author_04[]{
                                 ~~~~~~~~~~
                                 'PostgresDB' 이름을 찾을 수 없습니다.
    const authorRows = database.runQuery(`SELECT FIRST, LAST FROM AUTHORS`);
    return authorRows.map(row=>({first:row[0], last:row[1]}));
                          ~~~
                          'row' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
}
*/
/*
getAuthors_04 함수를 테스트하기 위해서는 모킹(mocking)한 PostgresDB를 생성해야 한다. 그러나 구조적
타이핑을 활용하여 더 구체적인 인터페이스를 정의하는 것이 더 나은 방법이다. PostgresDB를 DB_04로 
변경해 보겠다.
*/
interface DB_04{
    runQuery:(sql:string) => any[];
}
function getAuthors_04a(database:DB_04):Author_04[]{
    const authorRows = database.runQuery(`SELECT FIRST, LAST FROM AUTHORS`);
    return authorRows.map(row=>({first:row[0], last:row[1]}));
}
/*
runQuery 메서드가 있기 때문에 실제 환경에서도 getAuthors_04에 PostgresDB를 사용할 수 있다. 구조적 
타이핑 덕분에, PostgresDB가 DB_04 인터페이스를 구현하는지 명확히 선언할 필요가 없다. 타입스크립트는
그렇게 동작할 것이라는 것을 알아챈다.

테스트를 작성할 때, 더 간단한 객체를 매개변수로 사용할 수도 있다.
*/

function test_04(title:string, callback:()=>void):void{};
function expect_04(authors:Author_04[]){
    return {
        result: authors,
        toEqual: function(list:any[]){}
    };
}
function toEqual(list:any[]){}


test_04('getAuthors', ()=>{
    const authors = getAuthors_04a({
        runQuery(sql:string){
            return [['Toni','Morrison'], ['Maya','Angelou']];
        }
    });
    expect_04(authors).toEqual([
        ['Toni','Morrison'],
        ['Maya','Angelou']
    ]);
});
/*
타입스크립트는 테스트 DB가 해당 인터페이스를 충족하는지 확인한다. 그리고 테스트 코드에는 실제
환경의 데이터베이스에 대한 정보가 불필요하다. 심지어 모킹 라이브러리도 필요 없다. 추상화(DB_04)를
함으로써, 로직과 테스트를 즉정한 구현(PostgresDB)으로부터 분리한 것이다.

테스트 이외에 구조적 타이핑의 또 다른 장점은 라이브러리 간의 의존성을 완벽히 분리할 수 있다는 것이다.
이 내용은 아이템51에서 더 자세히 다룬다.
*/