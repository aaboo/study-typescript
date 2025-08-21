//p123
//아이템22. 타입 좁히기

//타입 넓히기와 마찬가지로 책의 내용보다는 ChatGPT의 내용이 이해하기 수월하여 그 내용을 담는다.
/* 
타입스크립트에서 타입 좁히기(Type Narrowing)는 변수나 값의 타입을 더 구체적인 타입으로 한정하는 과정이다.
즉 특정 조건에 맞춰 더 정확하고 제한적인 타입으로 변환하는 것이다.
타입 좁히기는 코드에서 변수의 타입을 더 엄격하게 관리할 수 있도록 도와준다.

타입 좁히기의 주요 방법
1. if문을 사용한 좁히기
 - if 조건문을 사용하여 값이 특정 타입일 때 그 타입을 좁힐 수 있다.
*/
let value_22: number | string = "Hello";

if(typeof value_22 === "string"){
    //여기서 value는 string 타입으로 좁혀짐
    console.log(value_22.toUpperCase()); //정상동작
}
/* 
2. instanceof를 사용한 좁히기
 - instantof를 사용하면 클래스나 객체의 타입을 좁힐 수 있다.
 */
class Animal_22 {}
class Dog_22 extends Animal_22  {}
let pet_22:Animal_22 = new Dog_22();
if(pet_22 instanceof Dog_22){    
    pet_22 //타입이 Dog_22
    console.log("It's a dog!");
}

interface A_22 {a:number}
interface B_22 {b:number}
function pickAB_22(ab:A_22|B_22){
    if('a' in ab){
        ab //타입이 A_22
    }else{
        ab //타입이 B_22
    }
    ab //타입이 A_22|B_22
}
/* 
3. null 또는 undefined 체크
 - 값이 null 또는 undefined 인지 확인하여 타입을 좁힐 수 있다.
*/
const el_22 = document.getElementById("foo"); //타입이 HTMLElement | null
if(el_22){
    el_22   //타입이 HTMLElement
    el_22.innerHTML = 'Party Time'.blink();
}else{
    el_22   //타입이 null
    alert('No element #foo');
}
/* 
4. 사용자 정의 타입 가드 함수
 - 타입을 좁히기 위해 사용자 정의 타입 보호 함수를 만들 수 있다.
 - isInputElement_22 함수가 "사용자 정의 타입 보호 함수"로써
   HTMLInputElement의 value key이 있으면 true, 없으면 false 를 반환하게 된다.
*/
function isInputElement_22(el:HTMLElement): el is HTMLInputElement{
    return 'value' in el;
}
/*
 - getElementContent_22 함수안에서 위의 함수로 걸러내어 HTMLInputElement와 HTMLElement를 좁힐 수 있다.
*/
function getElementContent_22(el:HTMLElement){
    if(isInputElement_22(el)){
        el; //타입이 HTMLInputElement
        return el.value
    }
    el; //타입이 HTMLElement
    return el.textContent;
}
/* 
어떤 함수들은 타입 가드를 사용하여 배열과 객체의 타입 좁히기를 할 수 있다. 예를 들어,
배열에서 어떤 탐색을 수행할 때 undefined가 될 수 있는 타입을 사용할 수 있다.
*/
const jackson5_22 = ['Jackie','Tito','Jermaine','Marlon','Michael'];
const members_22 = ['Janet','Michael'].map(
    who => jackson5_22.find(n => n===who)
); //타입이 (string | undefined)[]
/* 
Janet은 여기서 undefined를 가능케 한다.

filter 함수를 사용해 undefined를 걸러 내려고 해도 잘 동작하지 않는다.
*/
const members_22_1 = ['Janet','Michael'].map(
    who => jackson5_22.find(n => n===who)
).filter(who => who !== undefined); //타입이 그대로 (string|undefined)[]
/* 
이럴 때 타입가드를 사용하면 타입을 좁힐 수 있다.
*/
function isDefined_22<T>(x:T|undefined): x is T {
    return x!== undefined;
}
const memters_22_2 = ['Janet','Michael'].map(
    who => jackson5_22.find(n => n===who)
).filter(isDefined_22); //타입이 string[]

/* 
요약:
타입 좁히기는 값의 타입을 더 구체적으로 제한하는 방법으로, 주로 typeof, instanceof, 조건문 등을 사용하여
타입을 좁힌다. 이를 통해 코드에서 타입 안전성을 높이고, 더 정확한 타입을 다룰 수 있게 된다.
*/