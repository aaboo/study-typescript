//p75
//아이템 14. 타입 연산과 제너릭 사용으로 반복(중복) 줄이기
/**
 * DRY(don't repeat yourself) 원칙을 타입에도 최대한 적용해라
 * 타입에 이름을 붙여서 반복을 피해야 한다. extends를 사용해서 
    인터페이스 필드의 반복을 피해라
 * 타입들 간의 매핑을 위해 타입스크립트가 제공한 도구들을 익히자(keyof, typeof)
 * 제너릭 타입은 타입을 위한 함수와 같다. 타입을 반복하는 대신 
    제너릭 타입을 사용하여 타입들 간에 매핑을 하는 것이 좋다. 
    제너릭 타입을 제한하려면 extends 를 사용하면 된다.
 * 표준 라이브러리에 정의된 Pick, Partial, ReturnType 에 대한 사용법을 익히자.
 */

//비슷한 코드를 반복해 봅니다.
console.log(
    'Cylinder 1 x 1'
    , 'Surface area:', 6.283185*1*1+6.283185*1*1
    , 'Volume:', 3.14159*1*1*1
);
console.log(
    'Cylinder 1 x 2'
    , 'Surface area:', 6.283185*1*1+6.283185*2*1
    , 'Volume:', 3.14159*1*2*1
);
console.log(
    'Cylinder 2 x 1'
    , 'Surface area:', 6.283185*2*1+6.283185*2*1
    , 'Volume:', 3.14159*2*2*1
);

//반복을 제거해 코드를 개선해 봅시다.
const surfaceArea_14 = (r:number,h:number):number => 2 * Math.PI * r * (r+h);
const volume_14 = (r:number,h:number):number => Math.PI * r * r * h;
for(const [r,h] of [[1,1], [1,2], [2,1]]){
    console.log(
        `Cylinder ${r} x ${h}`
        , `Surface area: ${surfaceArea_14(r,h)}`
        , `Volumn: ${volume_14(r,h)}`
    );
}
//이게 바로, 같은 코드를 반복하지 말라는 DRY(don't repeat yourself) 원칙.

//타입 중복은 코드 중복만큼 많은 문제를 발생시킨다.
interface Person_14{
    firstName: string;
    lastName: string;
}
interface PersonWithBirthDate_14{
    firstName: string;
    lastName: string;
    birth: Date;
}
//위의 인터페이스에서 middleName을 Person_14에 추가한다고 가정했을 때
//PersonWithBirthDate_14 는 다른 인터페이스가 되어 버린다.
//Person_14/PersonWithBirthDate_14 예제에서 반복을 제거해 보자
interface Person_14a{
    firstName: string;
    lastName: string;
}
interface PersonWithBirthDate_14a{
    birth: Date;
}
//타입 형태는 유니온 형태로도 사용할 수 있다.
type PersonWithBirthDate_14b = Person_14a & {birth: Date};

//다음 예제의 거리 계산 함수에는 타입이 반복적으로 등장한다.
function distance_14a(a: {x:number, y:number}, b: {x:number, y:number}){
    return Math.sqrt(Math.pow(a.x-b.x, 2) + Math.pow(a.y-b.y, 2));
}
//코드를 수정에 타입을 추가한다.
interface Point2D_14{
    x:number;
    y:number;
}
function distance_14b(a:Point2D_14, b:Point2D_14){ /* */ }

//유형이 같은 여러 함수에도 적용할 수 있다.
type Options_14 = {
    [name:string]: [string];
}
//function get_14_1(url: string, opts: Options_14): Promise<Response>{ /** */ };
//function post_14_1(url: string, opts: Options_14): Promise<Response>{ /** */ };
////이것을 명명된 타입으로 분리해 낼 수 있단다.
//type HttpFunction = (url:string, opts:Options_14) => Promise<Response>;
//const get_14_2:HttpFunction = (url, opts) => { /** */ }

//인터페이스 선언할 때, 유형을 다른 인터페이스의 값으로 사용할 수 있는데
//State_14를 TopNavState_14에 확장하고자 할 때
interface State_14{
    userId: string;
    pageTitle: string;
    recentFiles: string[];
    pageContents: string;
}
interface TopNavState_14{
    userId: string;
    pageTitle: string;
    recentFiles: string[];
}
//아래 처럼 중복을 제거하는 방법도 존재한다.
interface TopNavState_14_1{
    userId: State_14['userId'];
    pageTitle: State_14['pageTitle'];
    recentFiles: State_14['recentFiles'];
}

//중복제거가 아직 끝나지 않았다. 
//State_14 내의 pageTitle의 타입이 바뀌면 TopNavState_14* 에도 반영된다.
//그러나 여전히 반복되는 코드가 존재한다.
//이 때 '매핑된 타입'을 사용하면 좀더 나아진다.
type TopNavState_14b = {
    [k in 'userId' | 'pageTitle' | 'recentFiles' ]: State_14[k]
};
//TopNavState_14b에 마우스를 올리면 정상적인 타입으로 편집기에 나타날 것이다.
//매핑된 타입은 배열의 필드를 루프 도는 것과 같은 방식이다.
//이 패턴은 표준 라이브러리에서도 일반적으로 찾을 수 있으며, Pick이라고 한다.
//lib.es5.d.ts(1598, 6)에 아래와 같이 정의되어 있다.
/*
type Pick<T,K> = { [k in K]: T[k]};
*/
//정의가 완전하지는 않지만 다음과 같이 사용할 수 있게된다.
type TopNavSate_14c = Pick<State_14, 'userId'|'pageTitle'|'recentFiles'>;
//TopNavState_14c에 마우스를 올리면 정상적인 타입으로 편집기에 나타날 것이다.
//여기서 Pick은 제너릭 타입 이라고 한다. Pick을 사용하는 것은
//함수를 호출하는 것과 마찬가지다. 마치 함수에서 두 개의 매개변수 값을 받아서
//결과값을 반환하는 것처럼, Pick은 T와 K 두 가지 타입을 받아서
//결과 타입을 반환한다.

//태그된 유니온 에서도 다른 형태의 중복이 발생할 수 있다.
//그런데 단순히 태그를 붙이기 위해서 타입을 사용한다면 어떨지 생각해 보자
interface SaveAction_14 {
    type: 'save';
    //...
}
interface LoadAction_14 {
    type: 'load';
    //...
}
type Action_14 = SaveAction_14 | LoadAction_14;
type ActionType_14 = 'save' | 'load'; //타입의 반복
//Action_14 유니온 타입을 인덱싱하면 타입 반복 없이 ActionType_14을
//정의할 수 있다.
type ActionType_14a = Action_14['type'];
//Action 유니온 타입을 더 추가하면 ActionType은 자동적으로 그 타입을 포함한다.
//ActionType_14a은 Pick을 사용하여 얻게 되는, type속성을 가지는 인터페이스와는 다르다.
type ActionRec_14 = Pick<Action_14, 'type'>; //{type:"save"|"load"}

//생성하고 난 다음에 변화(수정)가 되는 클래스를 정의한다면,
//update 메서드 매개변수의 타입은 생서자와 동일한 매개변수이면서
//타입 대부분이 선택적 필드가 된다.
interface Options_14a{
    width: number;
    height: number;
    color: string;
    label: string;
}
interface OptionsUpdate_14a{
    width?: number;
    height?: number;
    color?: string;
    label?: string;
}
class UIWidget14 {
    constructor(init: Options_14a){/** */}
    update(options: OptionsUpdate_14a){/** */}
}
//매핑된 타입과 keyof를 사용하면 Options_14a 로부터 OptionsUpdate_14b를
//만들 수 있다.
type OptionsUpdate_14b = {[k in keyof Options_14a]?: Options_14a[k]};
//keyof는 타입을 받아서 속성 타입의 유니온을 반환합니다.
type OptionsKeys_14a = keyof Options_14a;
//타입이 "width"|"height"|"color"|"label"
//매핑된 타입([k in keyof Options_14a])은 순회하며 Options 내 k 값에 해당하는
//속성이 있는지 찾는다. ?는 각 속성을 선택적으로(필수가 아니어도 되도록) 만든다.
//이 패턴 역시 아주 일반적이며 표준 라이브러리에 Partial 이라고 정의되어 있다.
class UIWidget_14a{
    constructor(init:Options_14a){/** */}
    update(options:Partial<Options_14a>){/** */}
}

//값의 형태에 해당하는 타입을 정의하고 싶을 때도 있다.
const INIT_OPTIONS_14 = {
    width: 640,
    height: 480,
    color: '#00FF00',
    label: 'VGA'
};
interface Options_14c {
    width: number;
    height: number;
    color: string;
    label: string;
}
//이런 경우 typeof를 사용한다.
type Options_14d = typeof INIT_OPTIONS_14;
//이 코드는 javascript의 런타임 연산자 typeof를 사용한 것처럼 보이지만
//실제로는 typescript에서 연산되며 훨씬 더 정확한 타입을 만든다.
//이와 같이 값으로부터 타입을 만들 때는 순서를 주의해야 한다.

//함수나 메서드에게도 적용할 수 있다.
function getUserInfo_14(userId:string){
    let name,age,height,weight,favoriteColor;
    //...
    return {
        userId,
        name,
        age,
        height,
        weight,
        favoriteColor
    }
}
//추론된 반환 타입은 { userId:string; name:string; age:number; ... }
//표준 라이브러리에 정의되있는 ReturnType 를 사용할 수 있다.
type UserInfo_14 = ReturnType<typeof getUserInfo_14>;
//ReturnType은 함수의 '값'인 getUserInfo14의 반환값(return)을
//기준으로 타입을 정의해 주는 역할을 한다.

//제너릭 타입의 또다른 사용법을 익혀보자
interface Name_14{
    first: string;
    last: string;
}
type DancingDuo_14<T extends Name_14> = [T, T];
//DancingDuo_14의 제너릭에서 T extends Name_14, 결국 T는 Name_14 타입확장이다.
//이는 제너릭을 확장할 때 사용하는 기법인데, 특성을 살펴보자. 
const couple1_14:DancingDuo_14<Name_14> = [
    {first:'Fred', last:'Asaire'},
    {first:'Ginger', last:'Rogers'}
]; //정상
//하지만 아래처럼 제너릭을 사용하지 않을 경우 오류가 발생한다.
/* 
    const couple2_14:DancingDuo_14<{first:string}> = [
    //                             ~~~~~~~~~~~~~~    
                //'{ first: string; }' 형식이 'Name_14' 제약 조건을 만족하지 않습니다.
                //'last' 속성이 '{ first: string; }' 형식에 없지만 'Name_14' 형식에서 필수입니다.ts(2344)
        {first:'Sonny'},
        {first:'Cher'}
    ]; //오류
 */
//{first:string}은 Name_14를 extends 하지 않기 때문에 오류가 발생한다.
//함수를 변수화하여 사용할 때도 제너릭에 영향을 받는다.
const dancingDuo = <T extends Name_14>(x:DancingDuo_14<T>)=>x;
//파라미터 타입에 Name14 확장버전인 T를 x라는 파라미터명으로 받아서 x를 반환한다.
const couple3_14 = dancingDuo([
    {first:'Fred', last:'Asaire'},
    {first:'Ginger', last:'Rogers'}
]); //정상
/* 
    const couple4_14 = dancingDuo([
        {first:'Bono'},
    //  ~~~~~~~~~~~~~~    
        {first:'Prince'}
    //  ~~~~~~~~~~~~~~    
    ]); //오류
    //'last' 속성이 '{ first: string; }' 형식에 없지만 'Name_14' 형식에서 필수입니다.ts(2741)
 */
//역시 Name14의 형식에 맞지 않기 때문에 오류가 발생했다.

//앞에 나온 Pick의 정의는 extends를 사용해서 완성할 수 있다.
//타입체커를 통해 기존 예제를 싱행해 보면 오류가 발생한다.
/* 
    type Pick_14a<T,K> = {
        [k in K]: T[k] 
    //        ~   ~~~~
        //'K' 형식은 'string | number | symbol' 형식에 할당할 수 없습니다.ts(2322)
    }
 */
//K는 T타입과 무관하고 범위가 너무 넓다.
//오류에서 보이는 바와 같이, K는 인덱스로 사용될 수 있는 
//string | number | symbol이 되어야 하며 실제로는 범위를 좀더 좁혀야 한다.
//K는 실제로 T의 Key 부분집합, 즉 keyof T가 되어야 함을 의미한다.
type Pick_14b<T, K extends keyof T> = {
    [k in K]: T[k]
}; //정상

//타입이 값의 집합이라는 관점에서 생각하면 extends는 '확장'이 아니라
//'부분집합' 으로 이해하는 편이 나을 것이다.
//A extends B => B는 A의 부분집합

//Name_14를 Pick으로 사용할 때, 잘못된 K를 대입해도 문제가된다.
type FirstLast_14 = Pick_14b<Name_14, 'first'|'last'>; //정상
/* 
    type FirstMiddle = Pick_14b<Name_14, 'first'|'middle'>; //오류
    //                                    ~~~~~~~~~~~~~~~~
    '"first" | "middle"' 형식이 'keyof Name_14' 제약 조건을 만족하지 않습니다.
    '"middle"' 형식은 'keyof Name_14' 형식에 할당할 수 없습니다.ts(2344)
 */