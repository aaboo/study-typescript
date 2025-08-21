//p65
//아이템 12. 함수 표현식에 타입 적용하기

/*
    1. 함수의 타입은 문장식 보다는 표현식을 사용하는 것이 좋다.(함수타입의 재사용을 위함)
    2. type, declare 문법을 눈여겨 보자
*/

//타입스크립트는 함수 '문장'보다는 '표현식'을 사용하는 것이 좋단다.
function rollDice12_1(sides:number):number{ return 0 } //문장
const rollDice12_2 = function(sides:number):number{return 0} //표현식
const rollDice12_3 = (sides:number):number => {return 0} //표현식

//함수표현식은 매개변수, 반환값까지 전체를 함수타입으로 선언하여 재사용할 수 있다는 장점이 있단다.
type DiceRollFn_12 = (sides:number) => number;
const rollDice12: DiceRollFn_12 = sides => { return 0 };//sides에 마우스를 올려보면 sides는
                                                        //이미 number 타입인 걸 알 수 있다.

//함수타입의 장점을 좀 더 알아보겠습니다.

//아래는 사칙연산을 하는 함수를 작성했는데... 반복적인 타입선언이 많다.
function add12(a:number, b:number){ return a+b }
function sub12(a:number, b:number){ return a-b }
function mul12(a:number, b:number){ return a*b }
function div12(a:number, b:number){ return a/b }
//type BinaryFn12 와 같이 함수의 매개변수와 반환값을 선언하면, add1~div1과 같이 타입을
//재선언할 필요가 없어 코드수를 줄일 수 있다.
type BinaryFn12 = (a:number, b:number) => number;
const add1: BinaryFn12 = (a,b) => a+b;
const sub1: BinaryFn12 = (a,b) => a-b;
const mul1: BinaryFn12 = (a,b) => a*b;
const div1: BinaryFn12 = (a,b) => a/b;

//타입스크립트는 공통 함수 시그니처를 타입으로 제공하기도 한다. 
//아래 fetch 함수는 공통함수로 반환타입이 Promise<Response>로 지정되어 있다.
const responseP12 = fetch('/quote?by=Mark+Twain'); //타입이 Promise<Response>
//그리고 response.json() 또는 response.text()를 사용하여 응답값을 추출한다.
async function getQuoter(){
    const response = await fetch('/quote?by=Mark+Twain');
    const quote = await response.json();
    return quote;
}
// {
//     "quote": "If you tell the truth, you don't have to remember anything.",
//     "source": "notebook",
//     "date": "1894"
// }

//하지만, 여기에는 버그가 있다. /quote 가 존재하지 않는 API라면, '404 not Found'에 대한 예외가 있으므로
//그럴 경우, 응답은 .json()은 JSON형식이 아니라는 새로운 오류 메시지를 담아 거절된 Promise로 응답하게 될 것이다.
//결국, 전달되어진 404오류가 위의 함수에서는 감추어진 채로 남게 된다.

//아래는 이를 개선한 방식이다.
//RequestInfo, RequestInit은 공통타입(표준 typescript 라이브러리에 정의된 요소)이다.
async function checkedFetch1(input:RequestInfo, init?:RequestInit){
    const response = await fetch(input, init);
    if(!response.ok){
        //비동기 함수 내에서 거절된 프로미스로 변환합니다.
        throw new Error('Request failed: '+ response.status);
    }
    return response;
}
//위와 같이 작성하는 방법도 있지만, 더 간결하게 아래처럼 작성할 수도 있다.
//먼저 함수의 표현식을 작성해 주었다.
declare function fetch12(
    input: RequestInfo, //공통타입(RequestInfo)
    init?: RequestInit //공통타입(RequestInit)
): Promise<Response> //공통타입 --> 이와 같이 라이브러리를 만들기 위해서는 공통 응답형식을 만드는 것이 중요

const checkedFetch2: typeof fetch12 = async(input, init)=>{
    const response = await fetch(input, init);
    if(!response.ok){
        throw new Error('Request failed: '+ response.status); //-->return 하지 말고, throw 한다.
    }
    return response;
}
//실수로 new Error를 return 할 경우 에러가 발생할 수 있으니, 주의하자
/*
const checkedFetch3: typeof fetch12 = async(input, init)=>{
      ~~~~~~~~~~~~~ : '(input: RequestInfo, init: RequestInit | undefined) => Promise<Response | Error>' 형식은 '(input: RequestInfo, init?: RequestInit | undefined) => Promise<Response>' 형식에 할당할 수 없습니다.
                        'Promise<Response | Error>' 형식은 'Promise<Response>' 형식에 할당할 수 없습니다.
                            'Response | Error' 형식은 'Response' 형식에 할당할 수 없습니다.
                                'Error' 형식에 'Response' 형식의 headers, ok, redirected, status 외 11개 속성이 없습니다.ts(2322)
    
    const response = await fetch(input, init);
    if(!response.ok){
        return new Error('Request failed: '+ response.status); //--> 이 부분에서 주의 필요
    }
    return response;
}
*/