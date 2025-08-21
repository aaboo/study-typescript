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

//const x: never = 12; //Type 'number' is not assignable to type 'never'.

type A = 'A';
type B = 'B';
type Twelve = 12;

type AB = 'A'|'B';
type AB12 = 'A'|'B'|12;

const a:AB = 'A'; //정상
//const c:AB = 'C'; //Type '"C"' is not assignable to type 'AB'

//정상
const ab:AB = Math.random() < 0.5 ? 'A' : 'B';
const ab12:AB12 = ab;//AB는 AB12의 부분집합임.

//비정상
declare let twelve:AB12;
//const back:AB = twelve; //Type 'AB12' is not assignable to type 'AB'
                        //Type '12' is not assignable to type 'AB'
                        //AB는 AB12의 부분집합이므로 AB에 AB12를 할당 할 수 없다.

interface Person07 {
    name:string;
}
interface Lifespan07 {
    birth:Date;
    death?:Date;
}

// 인터페이스를 & 로 연결하여 타입을 확장할 수 있다.
type PersonSpan07 = Person07 & Lifespan07;
const ps07:PersonSpan07 = {
    name: 'Alan Turing',
    birth: new Date('1912/06/23'),
    death: new Date('1954/06/07')
}

/*
K 타입이 never 인 이유는
keyof(A & B) = (keyof A) | (keyof B) // 합집합을 의미하며
keyof(A | B) = (keyof A) & (keyof B) // 교집합을 의미한다.

따라서 아래 type K는 공집합(never) 타입이 되는 것이다.
*/
type K = keyof(Person07 | Lifespan07); //K 타입이 never

/* const ps07_1:K = {
    //~~~~~~
        //'{ death: Date; }' 형식은 'never' 형식에 할당할 수 없습니다.
    //name: 'Alan Turing',
    //birth: new Date('1912/06/23'),
    death: new Date('1954/06/07')
} */


//extends 사용하여 타입을 확장시킬 수 있다. 
interface Person07_1 {
    name: string;
}
interface PersonSpan07_1 extends Person07_1 {
    birth: Date;
    death?: Date;
}
const ps07_2:PersonSpan07_1 = {
    name: "aaboo",
    birth: new Date("2024/12/04"),
    death: new Date("9999/12/31")
}

//extends 보강 설명
/* 
interface Vector1D {x:number}
interface Vector2D {x:number, y:number}
interface Vector3D {x:number, y:number, z:number}
*/
//위의 설정은 아래처럼 extends로 확장할 수 있다.
interface Vector1D {x:number};
interface Vector2D extends Vector1D {y:number};
interface Vector3D extends Vector2D {z:number};

//아래 extends 키워드는 제네릭 타입에서 부분집합을 의미하기도 한다.
function getKey<K extends string>(val: any, key: K){}
/* 
여기서 <K>는 string을 확장하여 사용한다는 것으로 
매개변수 에서 (key: K) 가 string을 확장한 것을 사용한다는 의미이다.
여기서 제네릭은 매개변수에 대한 형식을 순서없이 규정해주는 것으로 보인다.
*/
getKey({}, 'x'); //정상, 'x'는 string에 포함된다.
getKey({}, Math.random()<0.5?'a':'b'); //정상, 'a'|'b'는 string에 포함된다.
//getKey({}, document.title); //정상 document.title은 string이다. node 실행시 에러
//getKey({}, 12); 
//           ~~ : 'number' 형식의 인수는 'string' 형식의 매개 변수에 할당될 수 없습니다.

//아~ T

interface Point_04 {
    x:number;
    y:number;
}
type PointKeys = keyof Point_04; //keyof는 Point interface의 key값, 즉 "x"|"y" 다.

function sortBy<K extends keyof T, T>(vals:T[], key:K):T[]{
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
const pts: Point_04[] = [{x:1,y:1},{x:2,y:0}];
sortBy(pts, 'x'); //정상, 'x'는 'x'|'y'에 포함됨 (즉 keyof T)
sortBy(pts, 'y'); //정상, 'y'는 'x'|'y'에 포함됨
sortBy(pts, Math.random()<0.5?"x":"y"); //정상, 'x'|'y'는 'x'|'y'에 포함됨
//sortBy(pts, 'z');
//            ~~~ : '"z"' 형식의 인수는 'keyof Point' 형식의 매개 변수에 할당될 수 없습니다.


//타입이 집합이라는 관점은 배열과 튜플의 관계 역시 명확하게 만든다. 예를 들면
const list = [1,2];
//const tuple:[number, number] = list; //언뜻 tuple은 정상으로 여겨질 수 있으나 오류가 난다.
//      ~~~~~ : 'number[]' 형식은 '[number, number]' 형식에 할당할 수 없습니다.
//              대상에 2개 요소가 필요하지만, 소스에 더 적게 있을 수 있습니다.
/* 
number[] 형식은 [number, number]의 부분 집합이 아니기 때문에 할당할 수 없다. 그 반대로하면 된다.
*/
const tuple:number[] = list; //정상


const triple:[number, number, string] = [1,2,"3"];
const triple1: [number, number, string] = triple; //정상
//const double2: [number, number] = triple;
//      ~~~~~~~ : '[number, number, number]' 형식은 '[number, number]' 형식에 할당할 수 없습니다.
//                차소스에 3개 요소가 있지만, 대상에서 2개만 허용합니다.
/* 
triple은 정상이란다.triple1까지 정상이다.
하지만 double2의 [number, number] 형식은 triple의 [number, number, string] 형식에 포함되지 않는다
책에서는 그 이유를 매우 흥미롭다고 하는데...
타입스크립트에서 배열[]은 숫자의 오브젝트 {0:number, 1:number} 로 모델링하지 않고
{0:number, 1:number, length:2} 와 같이 모델링 되기 때문이라고 하는데... 그냥 그런 줄 알자
*/

//Exclude : 타입을 제외함 - 가끔 쓰일때가 있단다.
type T=Exclude<string|Date, string|number>;//T의 타입은 Date다. string|Date 에서 string|number 뺀 결과임
type NonZeroNums = Exclude<number, 0>; //NonZeroNums의 타입은 여전히 number
/* 
Exclude는 적정한 타입스크립트 타입<string,number,Date 등>을 사용할 때만 유효하다
*/
