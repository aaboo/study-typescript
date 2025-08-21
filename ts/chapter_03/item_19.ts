//p108
//아이템 19. 추론 가능한 타입을 사용해 장황한 코드 방지하기

/**
 * 타입스크립트가 타입을 추론할 수 있다면 타입 구문을 작성하지 않는 게 좋다.
 * 이상적인 경우 함수/메서드의 시그니처에는 타입 구문이 있지만, 
    함수 내의 지역 변수에는 타입 구문이 없다.
 * 추론될 수 있는 경우라도 객체 리터럴과 함수 반환에는 타입 명시를 고려해야 한다.
    이는 내부 구현의 오류가 사용자 코드 위치에 나타나는 것을 방지해 준다.
 */

let x_19:number = 12;
let x_19_1 = 12; //타입 추론으로 number가 배정되므로 위에 처럼 안해줘도 된다.

//책에서는 이런 추론 기능 때문에 타입의 선언은 오히려 코딩에 방해가 된다고 한다.

//더 복잡한 객체도 추론이 된다.
const person_19: {
    name: string;
    born: {
        where: string;
        when: string;
    };
    died: {
        where: string;
        when: string;
    }
} = {
    name: "Sojourner Truth"
    , born: {
        where: 'Swartekill, NY'
        , when: 'c.1797'
    }
    , died: {
        where: 'Battle Creek, MI'
        , when: 'Nov. 26, 1883'
    }
}
//타입을 생략하고 다음처럼 작성해도 충분!하다.
const person_19_1 = {
    name: "Sojourner Truth"
    , born: {
        where: 'Swartekill, NY'
        , when: 'c.1797'
    }
    , died: {
        where: 'Battle Creek, MI'
        , when: 'Nov. 26, 1883'
    }
};

//두 예제에서 person 타입은 동일하다. 타입을 작성하는 것은 거추장!스러울 뿐이다.

//다음 예제처럼 배열의 경우도 객체와 마찬가지.
function square_19(nums:number[]){
    return nums.map(x=>x*x);    
}
const squares = square_19([1,2,3,4]); //타입은 number[]
//타입스크립트는 입력받아 연산을 하는 함수가 어떤 타입을 반환하는지 알고 있다.

//타입스크립트는 우리가 예상하는 것보다 더 정확하게 추론하기도 한다.
const axis1_19: string = 'x'; //타입은 string
const axis2_19 = 'y'; //타입은 'y'
//axis2_19 변수를 string으로 예상하기 쉽지만 타입스크립트가 추론한 'y'가 더 정확한 타입.

//타입이 추론되면 리팩터링 역시 용이해진다.
interface Product_19 {
    id: number;
    name: string;
    price: number;
}

function logProduct_19(product:Product_19){
    const id: number = product.id;
    const name: string = product.name;
    const price: number = product.price;
    console.log(id, name, price);
}
//그런데 id에 문자도 들어올 수 있음을 나중에 알게 되었다 가정해 보자.
//그래서 Product_19 내의 id 타입을 변경한다. 그러면 logProuct_19() 내의
//id 변수 선언에 있는 타입과 맞지 않기 때문에 오류가 발생한다.
interface Product_19_2 {
    id: string;
    name: string;
    price: number;
}
/*
function logProduct_19_2(product: Product_19_2){
    const id: number = product.id;
        //~~'string' 형식은 'number' 형식에 할당할 수 없습니다.
    const name: string = product.name;
    const price: number = product.price;
    console.log(id, name, price);
}
*/

//logProduct_19_2 함수 내의 명시적 타입 구문이 없었다면, 코드는 아무런 수정 없이도
//타입 체커를 통과했을 거다.
//logProduct2는 비구조화 할당문을 사용해 구현하는 게 낫다.
function logProduct_19_3(product:Product_19_2){
    const {id, name, price} = product;
    console.log(id, name, price);
}
//비구조화 할당문은 모든 지역 변수의 타입이 추론되도록 한다.
//여기에 명시적 타입구문을 넣는다면 ... 불필요한 타입 선언으로 인해 코드가 번잡해 진다.
function logProduct_19_4(product:Product_19_2){
    const {id, name, price}:{id:string, name:string, price:number} = product;
    console.log(id, name, price);
}

//정보가 부족해서 타입스크립트가 스스로 타입을 판단하기 어려운 상황도 일부 있다.
//그 때는 명시적 타입 구문이 필요하다. 
//logProduct_19 함수에서 매개변수 타입을 Product_19로 명시한 경우가 그 예다.

//어떤 언어들은 매개변수의 최종 사용처까지 참고하여 타입을 추론하지만,
//타입스크립트는 최종 사용처까지 고려하지 않는다.
//타입스크립트에서 변수의 타입은 일반적으로 처음 등장할 때 결정된다.

//이상적인 타입스크립트 코드는 함수/메서드 시그니처에 타입 구문을 포함하지만,
//함수 내에서 생성된 지역변수에는 타입 구문을 넣지 않는다.
//타입구문을 생략하여 방해되는 것들을 최소화하고 코드를 읽는 사람이 구현 로직에
//집중할 수 있게 하는 것이 좋다.

//함수 매개변수에 타입구문을 생략하는 경우도 간혹 있다. 기본값이 있는 경우를 예로 보자.
function parseNumber_19(str:string, base=10){
    //...
}
//여기서 기본값이 10이기 대문에 base의 타입은 number로 추론된다.
//보통 타입정보가 있는 라이브러리에서, 콜백 함수의 매개변수 타입은 자동으로 추론된다.
//다음 예제에서 express HTTP 서버 라이브러리를 사용하는 request와 response의 
//타입 선언은 필요하지 않다.
/*
//이렇게 하지 맙시다.
app.get('/health', (request:express.Request, response:express.Response)=>{
    response.send('OK');
});

//이렇게 합시다.
app.get('/health', (request, response)=>{
    response.send('OK');
});
*/

//타입이 추론될 수 있음에도 여전히 타입을 명시하고 싶은 몇 가지 상황이 있다.
//그중 하나는 객체 리터럴을 정의할 때다.
const elmo_19:Product_19_2 = {
    name: 'Tickle Me Elmo'
    , id: '048188 627152'
    , price: 28.99
};

//이런 정의에 타입을 명시하면, 잉여 속성 체크(아이템11)가 동작한다.
//잉여 속성 체크는 특히 선택적 속성이 있는 타입의 오타같은 오류에 효과적이다.
//그리고, 변수가 사용되는 순간이 아닌 할당하는 시점에 오류가 표시된다.

//만약 타입구문을 제거한다면 잉여 속성 체크가 동작하지 않고, 객체를 선언한 곳이 아니라
//객체가 사용되는 곳에서 타입 오류가 발생한다.
/* 
const furby_19 = {
    name: 'Furby'
    , id: 630509430963
    , price: 35
}
logProduct_19_3(furby_19);
            //  ~~~~~~~~'{ name: string; id: number; price: number; }' 형식의 인수는 'Product_19_2' 형식의 매개 변수에 할당될 수 없습니다.
            //'id' 속성의 형식이 호환되지 않습니다.
            //'number' 형식은 'string' 형식에 할당할 수 없습니다.
//그러나 타입 구문을 제대로 명시한다면 ,실제로 실수가 발생한 부분에 오류를 표시해 준다.
const furby:Product_19_2 = {
    name: 'Furby'
    , id: 630509430963
    //~~'number' 형식은 'string' 형식에 할당할 수 없습니다.
    , price: 35
}
 */

//마찬가지로 함수의 반환에도 타입을 명시하여 오류를 방지할 수 있다.
//타입 추론이 가능할지라도 구현상의 오류가 함수를 호출한 곳까지 영향을 미치지 않도록
//하기 위해 타입 구문을 명시하는게 좋다.

//주식시세를 조회하는 함수를 작성했다고 가정해 보자
function getQuote_19(ticker:string){
    return fetch(`https://quotes.example.com/?q=${ticker}`)
        .then(response=>response.json());
}

//이미 조회한 종목을 다시 요청하지 않도록 캐시를 추가한다.

const cache_19: {[ticker:string]:number}={};
function getQuote_19_1(ticker:string){
    if(ticker in cache_19){
        return cache_19[ticker];
    }
    return fetch(`https://quotes.example.com/?q=${ticker}`)
        .then(response=>response.json())
        .then(quote=>{
            cache_19[ticker] = quote;
            return quote;
        });
}
//그런데 이 코드에는 오류가 있다. getQuest_191는 항상 Promise를 반환하므로
//if 구문에는 cache_19[ticker]가 아니라 Promise.resolve(cache_19[ticker])가 반환되도록
//해야한다. 
/* 
getQuote_19_1('MSFT').then();
                   // ~~~~'number | Promise<any>' 형식에 'then' 속성이 없습니다.
                   //'number' 형식에 'then' 속성이 없습니다.
 */
//이때 의도한 반환타입(Promise<number>)을 명시한다면, 정확한 위차에 오류가 표시된다.
const cache_19_1: {[ticker:string]:number}={};
function getQuote_19_2(ticker:string):Promise<number>{
    /*
    if(ticker in cache_191){
        return cache_191[ticker];
      //~~~~~~'number' 형식은 'Promise<number>' 형식에 할당할 수 없습니다.
    }
    */
    return fetch(`https://quotes.example.com/?q=${ticker}`)
        .then(response=>response.json())
        .then(quote=>{
            cache_19[ticker] = quote;
            return quote;
        });
}
getQuote_19_2('MSFT').then(); //정상

//반환 타입을 명시하면, 구현상의 오류가 사용자 코드의 오류로 표시되지 않는다.
//Promise와 관련된 오류를 피하는 데는 aysnc 함수가 효과적이다. 아이템 25 참조

//오류의 위치를 제대로 표시해 주는 이점 외에도, 반환 타입을 명시해야 하는 이유는
//두 가지 더 있다.

//첫 번째는 반환 타입을 명시히면 함수에 대해 더욱 명확하게 알 수 있기 때문이다.
//반환 타입을 명시하려면 구현하기 전에 입력 타입과 출력 타입니 무엇인지 알아야 한다.
//추후에 코드가 조금 변경되어도 그 함수의 시그니처는 쉽게 바뀌지 않는다.
//미리 타입을 명사히는 방법은 함수를 구현하기 전에 테스트를 먼저 작성하는 테스트 주도 개발
//(test driven development, TDD)과 비슷하다.
//전체 타입 시그니처를 먼저 작성하면 구현에 맞추어 주먹구구식으로 시그니처가 작성되는 것을
//방지하고 제대로 원하는 모양을 얻게 된다.

//두 번째 이유는 명명된 타입을 사용하기 위해서다.
//예를 들어, 다음 함수에서는 반환 타입을 명시하지 않기로 했다. 
interface Vector2D_19 {x:number; y:number;}
function add_19(a:Vector2D_19, b:Vector2D_19){
    return { 
        x: a.x+b.x
        , y: a.y+b.y
    }
}
//타입스크립트는 반환 타입을 {x:number; y:number;}로 추론했다. 
//이런 경우 Vector2D_19와 호환되지만, 입력이 Vector2D_19인데 반해 출력은
//Vector2D_19가 아니기 때문에 사용자 입장에서 당활스러울 수 있다. 

//반환 타입을 명시하면 더욱 직관적인 표현이 된다.
//그리고 반환 값을 별도의 타입으로 정의하면 타입에 대한 주석을 작성할 수 있어서
//더욱 자세한 설명이 가능하다. 추론된 반환 타입이 복잡해질수록 명명된 타입을 제공하는
//이점은 커진다.

//린터(linter)를 사용하고 있다면 eslint 규칙 중 no-inferrable-types(스펠링 주의, r이 두 개)
//을 사용해서 작성된 모든 타입 구문이 정말로 필요한지 확인할 수 있다.
