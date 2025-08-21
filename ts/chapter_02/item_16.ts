//p89
//아이템 16. number 인덱스 시그니처보다는 Array, 튜플, ArrayLike를 사용하기

/**
 * 배열은 객체이므로 Key는 숫자가 아니라 문자열이다. 
    인덱스 시그니처로 사용된 number 타입은 버그를 잡기 위한
    순수 typescript 코드이다.
 * 인덱스 시그니처에 number를 사용하기보다 Array나 튜플, 또는
    ArrayLike타입을 사용하는 것이 좋다.
 */

//Array에 대한 타입선언은 lib.es5.d.ts에서 확인할 수 있다.
interface Array<T>{
    //...
    [n:number]: T;
}

//배열의 key의 타입이 string일 경우 문제를 일으키지 않는 것은 Javascript의 문제점 중에 하나이다.
const xs:number[] = [1,2,3];
const x0 = xs[0]; //정상
const x1 = xs['1']; //정상 -> 책에서는 Javascript의 문제점으로 지적

//아래 예제에서는 T의 배열형식(T[])인 array 매개변수가
//string 형식의 인덱스 매개변수인 k 를 사용하였을 때
//typescript에서는 오류로 간주한다. 
//typescript에서 배열의 인덱스 타입은 number 여야만 하기 때문이다.
/* 
    function get<T>(array:T[], k:string):T{
        return array[k];
        //           ~
        //인덱스 식이 'number' 형식이 아니므로 
        //요소에 암시적으로 'any' 형식이 있습니다.ts(7015)
    }
 */
//javascript에서도 배열을 Object.keys로 쪼갤 경우 key는 string형식이다.
const keys = Object.keys(xs); //key의 타입이 string[]
for(const key in xs){
    key; //key 타입이 string
    const x = xs[key]; //key 타입이 string -> 책에서는 number 라고 함.
}
//배열을 forEach로 돌리면 인덱스 타입이 number로 나타난다.
xs.forEach((x,i)=>{
    x; //타입이 number
    i; //타입이 number
});
//for(;;)를 사용할 경우도 인덱스 타입이 number로 나타난다.
for(let i=0; i<xs.length; i++){
    i; //타입이 number
    const x = xs[i]; //타입이 number
}

//배열 형태를 사용할 때는 인덱스 시그니처(T[]) 대신, ArrayLike를 사용하자.
function checkedAccess<T>(xs: ArrayLike<T>, i:number):T{
    if(i<xs.length){
        return xs[i];
    }
    throw new Error('배일의 끝을 지나서 ${i}를 접근하려고 했습니다.');
}
const toupleLike: ArrayLike<string> = {
    '0': 'A',
    '1': 'B',
    length:2
}//정상
//아래와 같이 ArrayLike 대신 string[] 유사한 것을 사용할 경우 타입오류가 남
/* 
const toupleLike2: string[] = {
    //~~~~~~~~~~~
    //'{ 0: string; 1: string; length: number; }' 형식에 'string[]' 형식의 
    //pop, push, concat, join 외 25개 속성이 없습니다.ts(2740)
    0: 'A',
    1: 'B',
    length:2
}//타입체커 오류
 */
