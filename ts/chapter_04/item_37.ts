//p198
//아이템37. 공식 명칭에는 상표를 붙이기

/**
 * 타입스크립트는 구조적 타이핑(덕 타이핑)을 사용하기 때문에, 값을 세밀하게 구분하지 못하는 경우가 있다. 
   값을 구분하기 위해 공식 명칭이 필요하다면 상표를 붙이는 것을 고려해야 한다.
 * 상표 기법은 타입 시스템에서 동작하지만 런타임에 상표를 검사하는 것과 동일한 효과를 얻을 수 있다.
 */

/*
구조적 타이핑(아이템4)의 특성 때문에 가끔 코드가 이상한 결과를 낼 수 있다. 
*/
interface Vector2D_37 {
    x: number;
    y: number;
}
function calculateNorm_37(p:Vector2D_37){
    return Math.sqrt(p.x*p.x + p.y*p.y);
}
calculateNorm_37({x:3, y:4}); //정상, 결과는 5
const vec3D_37 = {x:3, y:4, z:1}
calculateNorm_37(vec3D_37); //정상, 결과는 동일하게 5
/*
이 코드는 구조적 타이핑 관점에서는 문제가 없기는 하지만, 수학적으로 따지면 2차원 벡터를 사용해야
이치에 맞는다.

calculateNorm_37 함수가 3차원 벡터를 허용하지 않게 하려면 공식 명칭(nominal typing)을 사용하면 된다.
공식 명칭을 사용하는 것은, 타입이 아니라 값의 관전에서 Vector2D라고 말하는 것이다. 공식 명칭 개념을
타입스크립트에서 흉내 내려면 '상표(brand)'를 분이면 된다.(비유를 들자면 스타벅스가 아니라 커피)
*/
interface Vector2D_37a {
    _brand: '2d';
    x: number;
    y: number;
}
function vec2D_37a(x:number, y:number):Vector2D_37a{
    return {x, y, _brand:'2d'};
}
function calculateNorm_37a(p:Vector2D_37a){
    return Math.sqrt(p.x*p.x + p.y+p.y); //기존과 동일
}
calculateNorm_37a(vec2D_37a(3,4)); //정상, 5를 반환
const vec3D_37a = {x:3, y:4, z:1};
/*
calculateNorm_37a(vec3D_37a);
                  ~~~~~~~~~
'{ x: number; y: number; z: number; }' 형식의 인수는 'Vector2D_37a' 형식의 매개 변수에 할당될 수 없습니다.
'_brand' 속성이 '{ x: number; y: number; z: number; }' 형식에 없지만 'Vector2D_37a' 형식에서 필수입니다.
*/

/*
상표(_brand)를 사용해서 calculateNorm_37a 함수가 Vector2D_37a 타입만 받는 것을 보장한다. 그러나
vec3D_37a 값에 _brand:'2d' 라고 추가하는 것 같은 악의적은 사용을 막을 수 있는 방법은 없다. 다만
단순한 실수를 방지하기에는 충분하다.

상표 기법은 타입시스템에서 동작하지만 런타입에 상표를 검사하는 것과 동일한 효과를 얻을 수 있다. 
타입시스테이기 때문에 런타임 오버헤드를 없앨 수 있고 추가 속성을 붙일 수 없는 string이나 number 같은
내장 타입도 상표화할 수 있다.

예를 들어, 절대 경로를 사용해 파일 시스템에 접근하는 함수를 가정해 보겠다. 런타임에는 절대 경로('/')로
시작하는지 체크하기 쉽지만, 타입 시스템에서는 절대경로를 판단하기 어렵기 때문에 상표 기법을 사용한다.
*/
type AbsolutePath_37 = string & {_brand: 'abs'};
function listAbsolutePath_37(path:AbsolutePath_37){
    // ...
}
function isAbsolutePath_37(path:string): path is AbsolutePath_37 {
    return path.startsWith('/');
}
/*
string 타입이면서 _brand 속성을 가지는 객체를 만들 수는 없다.
AbsolutePath는 온전히 타입 시스템의 영역이다.

만약 path 값이 절대 경로와 상대경로 둘 다 될 수 있다면, 타입을 정제해 주는 타입 가드를 사용해서 
오류를 방지할 수 있다.
*/
function f(path:string){
    if(isAbsolutePath_37(path)){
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
function binarySearch_37<T>(xs:T[], x:T):boolean {
    let low = 0, high = xs.length - 1;
    while(high >= low){
        const mid = low + Math.floor((high-low)/2);
        const v = xs[mid];
        if(v === x) return true;
        [low, high] = x > v ? [mid+ 1, high] : [low, mid -1];
    }
    return false;
}
/*
이진 검색은 이미 정렬된 상태를 가정하기 때문에, 목록이 이미 정렬되어 있다면 문제가 없다. 하지만 목록이
정렬되어 있지 않다면 잘못된 결과가 나온다.타입스크립트 타입 시스템에서는 목록이 정렬되어 있다는 의도를
표현하기 어렵다. 따라서 다음 예제처럼 상표 기법을 사용해 보겠다.
*/
type SortedList_37<T> = T[] & {_brand: 'sorted'};
function isSorted_37<T>(xs:T[]):xs is SortedList_37<T>{
    for(let i=1; i < xs.length; i++){
        if(xs[i] < xs[i-1]){
            return false;
        }
    }
    return true;
}
function binarySearch_37a<T>(xs:SortedList_37<T>, x:T): boolean{
    if(!isSorted_37(xs)) return false;
    // ...
    return true;
}
/*
binarySearch_37a를 호출하려면, 정렬되었다는 상표가 붙은 SortedList_37 타입의 값을 사용하거나
isSorted_37을 호출하여 정렬되었음을 증명해야 한다. isSorted_37에서 목록 전체를 루프 도는 것이
효율적인 방법은 아니지만 적어도 안전성은 확보할 수 있다.

앞의 예제는 타입 체케를 유용하게 사용하는 일반적인 패턴이다.예를 들어, 객체의 메서드를 호출하는 경우
null이 아닌 객체를 받거나 조건문을 사용해서 해당 객체가 null이 아닌지 체크하는 코드와 동일한 형태이다.

number 타입에도 상표를 붙일 수 있다. 예를 들어, 단위를 붙여 보겠다.
*/
type Meters_37 = number & {_brand: 'meters'};
type Seconds_37 = number & {_brand: 'seconds'};

const meters_37 = (m:number) => m as Meters_37;
const seconds_37 = (m:number) => m as Seconds_37;

const oneKm_37 = meters_37(1000); //타입이 Meters_37
const oneMin_37 = seconds_37(60); //타입이 Seconds_37
/*
number 타입에 상표를 붙여도 산술 연산 후에는 상표가 없어지기 때문에 실제로 사용하기에는 무리가 없다.
*/
const tenKm_37 = oneKm_37 * 10; //타입이 number;
const v_37 = tenKm_37 / oneMin_37; //타입이 number;

const tenKm_37a = oneKm_37 * 10 as Meters_37; //타입이 Meters_37;
const v_37a = tenKm_37 / oneMin_37 as Seconds_37; //타입이 Seconds_37;