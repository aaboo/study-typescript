//p248
//아이템50. 오버로딩 타입보다는 조건부 타입을 사용하기

/**
 * 오버로딩 타입보다 조건부 타입을 사용하는 것이 좋다. 
   조건부 타입은 추가적인 오버로딩 없이 유니온 타입을 지원할 수 있다.
 */

/*
double_50 함수를 만들어 보겠다.

function double_50(x){
                   ~
                   'x' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
  return  x+x;
}
*/

/*
이 함수는 타입체크 오류가 발생하였으며 원인은 x 매개변수 때문이다.
(정상을 만들기 위한 환경설정은 tsconfig.json에서 strict:false, noImplicitAny:false 로 해야 한다.)

double_50 함수에는 string 또는 number 타입의 매개변수가 들어올 수 있을 것으로 보인다.
그러므로 유니온 타입을 추가했다. (참고로 타입 스크립트의 함수 오버로딩 개념을 사용했다. 아이템3 참조)
*/
function double_50(x:number|string):number|string;
function double_50(x:any){ return x+x; };
/*
선언이 틀린 것은 아니지만, 모호한 부분이 있다. 
*/
const num_50 = double_50(12); //타입이 string|number
const str_50 = double_50('x'); //타입이 string|number
/*
double_50에 number 타입을 매개변수로 넣으면 number 타입을 반환한다. 그리고 string 타입을 매개변수로
넣으면 string 타입을 반환한다. 그러나 선언문에는 number 타입을 매개변수로 넣고 string 타입을 반환한다.

제너릭을 사용하면 이런한 동작을 모델링할 수 있다.
*/
function double_50a<T extends number|string>(x:T):T;
function double_50a(x:any){ return x+x; }

const num_50a = double_50a(12); //타입이 12
const str_50a = double_50a('x'); //타입이 "x"
/*
타입을 구조적으로 만들어 보려는 시도는 좋았지만 이제는 타입이 너무 과하게 구체적이다. string 타입을
매개변수로 넘기면 string 타입이 반환되어야 하는데 리터럴 문자열 'x'를 매개변수를 그데로 반환한다. 
개선해 보자
*/
function double_50b(x:number):number;
function double_50b(x:string):string;
function double_50b(x:any){ return x+x; }

const num_50b = double_50b(12); //타입이 number
const str_50b = double_50b('x'); //타입이 string
/*
반환 타입이 명학해 졌다. 하지만, 유니온 타입에 관련해서 문제가 발생하는 것은 왜일까?
정상이었던 double_50b을 아래처럼 다른 함수안에서 사용되어도 오류가 발생한다.
*/
function f_50(x:number|string){
  /*
  return double_50b(x);
                    ~
                    이 호출과 일치하는 오버로드가 없습니다.
                    오버로드 1/2('(x: number): number')에서 다음 오류가 발생했습니다.
                      'string | number' 형식의 인수는 'number' 형식의 매개 변수에 할당될 수 없습니다.
                        'string' 형식은 'number' 형식에 할당할 수 없습니다.
                    오버로드 2/2('(x: string): string')에서 다음 오류가 발생했습니다.
                      'string | number' 형식의 인수는 'string' 형식의 매개 변수에 할당될 수 없습니다.
                        'number' 형식은 'string' 형식에 할당할 수 없습니다.
  */
}
/*
이러한 오류를 해결하기 위해서는 조건부 타입(conditional type)을 사용하는 것이다.
조건부 타입은 타입 공간의 if 구문과 같다.
*/
function double_50c<T extends number|string>(x:T):T extends string ? string:number;
function double_50c(x:any) { return x+x; }
/*
이 코드는 제너릭을 사용했던 예제와 유사하지만, 반환 타입이 더 정교하다. 

조건부 타입의 반환값이라면 앞선 모든 예제가 동작한다.
*/
const num_50c = double_50c(12); //타입이 number
const str_50c = double_50c('x'); //타입이 string
function f_50a(x:number|string){ //반환타입이 string | number
  return double_50c(x);
}
/*
유니온에 조건부 반환 타입을 적용하면, 조건부 타입의 유니온으로 분리되기 때문에 number|string의
경우에도 동작한다. 예를 들어 T가 number|string 이라면, 타입스크립트는 조건부 타입을 다음 단계로 해석한다.

    (number|string) extends string ? string : number
->  (number extends string ? string : number) | (string extends string ? string : number)
->  number | string
*/

/*
오버로딩 타입이 작성하기 쉽지만, 조건부 타입은 개별 타입의 유니온으로 일반화하기 때문에 타입이 더
정확해 진다. 타입 오버로딩이 필요한 경우에 가끔 조건부 타입이 필요한 상황이 발생한다.각각의 오버로딩
타입이 독립적으로 처리되는 반면, 조건부 타입은 타입 체커가 단일 표현식으로 받아 들이기 때문에 유니온
문제를 해결할 수 있다. 오버로딩 타입을 작성 중이라면 조건부 타입을 사용해서 개선할 수 있을지
검토해 보는 것이 좋다.

*/