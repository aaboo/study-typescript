//p268
//아이템54. 객체를 순회하는 노하우

/**
 * 객체를 순회할 때, 키가 어떤 타입인지 정확히 파악하고 있다면 let k:keyof T와 for-in 루프를 사용하자.
   함수의 매개변수로 쓰이는 객체에는 추가적인 키가 존재하 ㄹ수 있다는 점을 명심하자
 * 객체를 순회하며 키와 값을 얻는 가장 일반적인 방법은 Object.entries를 사용하는 것이다.
 */

const obj_54 = {
    one: 'uno'
    , two: 'dos'
    , three: 'tres'
}
for(const k in obj_54){
    /*
    const v = obj_54[k];
              ~~~~~~~~~
              'string' 형식의 식을 '{ one: string; two: string; three: string; }' 인덱스 형식에 
              사용할 수 없으므로 요소에 암시적으로 'any' 형식이 있습니다.
    */
}
/*
k의 타입은 string인 반면, obj 객체에는 'one','two','three' 세 개의 키만 존재한다. k와 obj 객체의 타입이
서로 다르게 추론되어 오류가 발생한 것이다.

k의 타입을 더욱 구체적으로 명ㅅ히해 주면 오류는 사라진다.
*/
//let k_54:keyof obj_54; //타입이 string | number | symbol
//let k_54a:typeof obj_54; //타입이 { one: string; two: string; three: string; }
let k_54b:keyof typeof obj_54; //타입이 "one" | "two" | "three"
for(k_54b in obj_54){
    const v = obj_54[k_54b];
}
/*
또 다른 예제를 보겠다. 
*/
interface ABC_54 {
    a:string;
    b:string;
    c:number;
}
function foo_54(abc:ABC_54){
    for(const k in abc){
        /*
        const v = abc[k];
                  ~~~~~~
                  'string' 형식의 식을 'ABC_54' 인덱스 형식에 사용할 수 없으므로
                  요소에 암시적으로 'any' 형식이 있습니다.
        */
    }
}

function foo_54a(abc:ABC_54){
    let k:keyof ABC_54;
    for(k in abc){ //const k인 경우 오류
        const v = abc[k]; //string|number
    }
}
/*
k가 "a"|"b"|"c" 타입으로 한정되어 문제가 된 것처럼, v도 string|number 타입으로 한정되어 범위가 너무 좁아
문제가 된다. 
*/
function foo_54b(abc:ABC_54){
    for(const [k,v] of Object.entries(abc)){
        k; //string 타입
        v; //any 타입
    }
}
/*
코드가 직관적이지 않지만 Object.entries를 사용하여 객체의 순환을 사용할 수 있다.

한편, 객체를 다룰 때에는 항상 '프로토타입 오염'의 가능성을 염두에 두어야 한다. for-in 구문을 사용하면,
객체의 정의에 없는 속성이 갑자기 등장할 수 있다.

Object.prototype.z = 3;
const obj = {x:1,y:2};
for(const k in obj) { console.log(k); } //결과값 x, y, z
*/

/*
실제 작업에서는 Object.prototype에 순회 가능한 속성을 절대로 추가하면 안된다. for-in 루프에서 k가
string 키를 가지게 된다면 프로토타입 오염의 가능성을 의심해 봐야 한다.

객체를 순회하며 키와 값을 얻으려면, (let k: keyof T) 같은 keyof 선언이나 Object.entries를 사용하면 된다.
keyof 선언은 상수이거나 추가적인 키없이 정확한 타입을 원하는 경우에 적절하고, Object.entries 는 더욱 
일반적으로 쓰이지긴 하지만 다루기가 까다롭다.
*/