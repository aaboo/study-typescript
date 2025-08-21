//p142
//아이템26. 타입추론에 문맥이 어떻게 사용되는지 이해하기

/**
 * 타입 추론에서 문맥이 어떻게 쓰이는지 주의해서 살펴봐야 한다.
 * 변수를 뽑아서 별도로 선언했을 때 오류가 발생한다면 타입 선언을 추가해야 한다.
 * 변수가 정말로 상수라면 상수 단언(as const)을 사용해야 하지만 상수 단언을 사용하면 저의한 곳이 아닌
   사용한 곳에서 오류가 발생하므로 주의해야 한다.
*/

type Language_26 = 'JavaScript' | 'TypeScript' | 'Python';
function setLanguage_26(language:Language_26){/* ... */}

setLanguage_26('JavaScript'); //정상
let language_26 = 'JavaScript';
/*
setLanguage_26(language_26); //오류
//             ~~~~~~~~~~~ : 'string' 형식의 인수는 'Language' 형식의 매개 변수에 할당될 수 없습니다.
*/
/*
language_26 변수를 사용하여 setLanguage에 사용할 때 오류가 발생한다.
이 문제를 해결하는 방법은 두 가지가 있다. 
첫 번째 해법은 타입 선언에 language_26의 가능한 값을 제한하는 것이다.
*/
let language_26a : Language_26 = 'JavaScript';
setLanguage_26(language_26a); //정상
/*
두 번째 방법은 변수를 상수로 만드는 것이다.
*/
const language_26b = 'JavaScript';
setLanguage_26(language_26b); //정상
/*
const를 사용하여 타입 체커에게 language_26b는 변경할 수 없다고 알려준다.
따라서 타입스크립트는 language_26b에 대해서 더 정확한 타입인 문자열 리터럴 "JavaScript"로 추론할 수 있다.
"JavaScript"는 Language_26에 할당할 수 있으므로 타입 체크를 통과한다.
물론 language_26b를 재할당할 필요가 있다면 한다면 타입 선언이 필요한 것이다.

튜플의 사용은 주의가 필요한다.
*/
//매개변수는 (latitute, longitute) 쌍임.
function panTo_26(where:[number, number]){/* ... */}
panTo_26([10,20]); //정상
const loc_26 = [10,20];
/*
panTo_26(loc_26); //오류
         ~~~~~~ : 
    'number[]' 형식의 인수는 '[number, number]' 형식의 매개 변수에 할당될 수 없습니다.
    대상에 2개 요소가 필요하지만, 소스에 더 적게 있을 수 있습니다.
*/
const loc_26a:[number, number] = [10,20];
panTo_26(loc_26a); //정상
/*
as const를 사용하면 오류가 발생한다.
*/
const loc_26b = [10,20] as const;
/*
panTo_26(loc_26b); //오류
         ~~~~~~~ : 
    'readonly [10, 20]' 형식의 인수는 '[number, number]' 형식의 매개 변수에 할당될 수 없습니다.
    'readonly [10, 20]' 형식은 'readonly'이며 변경 가능한 형식 '[number, number]'에 할당할 수 없습니다.
*/
/*
as const를 사용해야만 한다면 매개변수를 readonly로 받는 함수로 만들어줘야 한다.
*/
function panTo_26a(where:readonly [number, number]){/* ... */}
panTo_26a(loc_26b); //정상
/*
객체 사용시 주의점
*/
type Language_26a = 'JavaScript' | 'TypeScript' | 'Python';
interface GovernedLanguage_26 {
    language: Language_26a;
    organization: string;
}
function complain_26(language:GovernedLanguage_26){/* ... */}
complain_26({language: 'TypeScript', organization: 'Microsoft'}); //정상
const ts_26 = {
    language: 'TypeScript'
    , organization: 'Microsoft'
}
/*
complain_26(ts_26); //오류
            ~~~~~
    '{ language: string; organization: string; }' 형식의 인수는
        'GovernedLanguage_26' 형식의 매개 변수에 할당될 수 없습니다.
    'language' 속성의 형식이 호환되지 않습니다.
    'string' 형식은 'Language_26a' 형식에 할당할 수 없습니다.
*/
/*
ts_26객체에서 language의 타입은 string으로 추론된다.
이 문제는 타입 선언을 추가하거나(const ts:GovernedLanguage_26 = ...)
상수 단언(as const)를 사용해 해결할 수 있다.
*/
//타입 선언 추가하여 오류 해결
const ts_26a:GovernedLanguage_26 = {
    language: 'TypeScript'
    , organization: 'Microsoft'
}
complain_26(ts_26a);
//상수 단언을 추가하여 오류 해결
const ts_26b = {
    language: 'TypeScript'
    , organization: 'Microsoft'
} as const
complain_26(ts_26b);
/*
콜백 사용시 주의점
*/
function callWithRandomNumbers_26(fn:(n1:number, n2:number)=>void){
    fn(Math.random(), Math.random());
}
callWithRandomNumbers_26((a,b)=>{
    a; //타입이 number
    b; //타입이 number
    console.log(a + b);
})
/*
callWithRandomNumbers_26의 타입 선언으로 인해 a와 b의 타입이 number로 추론된다.
*/
/*
const fn_26 = (a,b)=>{}
               ~ ~
    'a' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
    'b' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
callWithRandomNumbers_26(fn_26); //정상
*/
/*
일반적으로 아래와 같이 선언하면 타입 체커 오류가 발생하여 하지만
callWithRandomNumber_26(fn_26)으로 하면 정상이 되긴 한다.

a와 b 매개변수에 타입을 추가하여 정상으로 나타난다.
*/
const fn_26a = (a:number,b:number)=>{}
callWithRandomNumbers_26(fn_26a); //정상