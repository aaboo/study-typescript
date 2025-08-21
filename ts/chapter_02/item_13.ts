//p69
//아이템 13. 타입과 인터페이스의 차이점 알기

/*
    타입 선언과 인터페이스 선언의 차이점을 살펴본다.
*/

//타입 선언
type TState_13 = { 
    name: string;
    capital: string;
}
//인터페이스 선언
interface IState_13 {
    name: string;
    capital: string;
}
//둘 다, 항목 체크가 엄격하다.
const wyoming13_1: TState_13 = {
    name: 'Wyoming'
    , capital: 'Cheyenne'
//  , population: 500000
//    ~~~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있으며 'TState_13' 형식에 'population'이(가) 없습니다.ts(2353)
}
const wyoming13_2: IState_13 = {
    name: 'Wyoming'
    , capital: 'Cheyenne'
//  , population: 500000 
//    ~~~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있으며 'IState_13' 형식에 'population'이(가) 없습니다.ts(2353)
}

//인덱스 시그니처 "[key:string]:string"도 둘 다 사용이 가능하다.
type TDict_13 = { [key:string]: string };
interface IDict_13 {
    [key:string]: string;
}

//또한 함수타입도 둘 다 정의가 가능하다.
type TFn_13 = (x:number) => string;
interface IFn_13{
    (x:number): string
}
const toStrT: TFn_13 = x => '' + x; //정상
const toStrI: IFn_13 = x => '' + x; //정상
//이런 단순한 함수 타입에는 타입과 인터페이스를 모두 사용할 수 있다.
type TFnWithProperties_13 = {
    (x:number): number;
    prop: string;
}
interface IFnWithProperties_13 {
    (x:number): number;
    prop: string;
}
//타입별칭과 인터페이스는 모두 제너릭이 가능하다.
type TPair_13<T> = {
    first: T;
    second: T;
}
interface IPair_13<T>{
    first:T;
    second:T;
}
//인터페이스는 타입을 확장할 수 있으며(주의사항은 뒤에서 설명), 타입은 인터페이스를 확장할 수 있다.
//IStateWidthPop_13과 TstateWidthPop_13은 동일하다. 여기서 주의할 점은...
//인터페이스는 유니온 타입 같은 복잡한 타입을 확장하지 못한다. 복잡한 타입을 확장하고 싶다면 타입과 &를 사용해야 한다
interface IStateWithPop_13 extends TState_13 {
    population: number;
}
type TStateWithPop_13 = IState_13 & { population: number; }
//class를 구현(implements)할 때는, 타입(TState_13)과 인터페이스(IState_13)을 둘 다 사용할 수 있다.
class StateT_13 implements TState_13 {
    name:string = '';
    capital:string = '';
}
class StateI_13 implements IState_13 {
    name:string = '';
    capital:string = '';
}
//지금까지는 인터페이스와 타입의 비슷한 점을 알아보았다.
//이제부터는 다른 점을 알아본다.
//이미 언급한데로 인터페이스는 타입과 같이 유니온이라는 개념이 없다.
type AorB_13 = 'a' | 'b'; //유니온타입
//인터페이스는 타입을 확장할 수 있지만 유니온할 수 없다.
//그런데 유니온 타입을 확장하는 게 필요할 때가 있다.
//다음 코드를 예를 들어본다.
type Input_13 = { /* */ };
type Output_13 = { /* */ };
interface VariableMap_13 {
    [name:string]: Input_13 | Output_13;
}
//또는 아래와 같은 코드라고 가정하자.
type NamedVariable_13 = (Input_13 | Output_13) & { name:string };
//NamedVariable_13 타입은 인터페이스로 표현이 불가능하다.

//type 키워드는 일반적으로 interface보다 쓰임새가 많다.
//type 키워드는 유니온이 될 수도 있고, 매핑된 타입 또는 조건부 타입 같은 고급 기능에 활용되기도 한다.

//튜플 배열 타입도 type 키워드를 이용해 더 간결하게 표현할 수 있다.
type Pair_13 = [number, number];
type StringList_13 = string[];
type NamedNums_13 = [string, ...number[]];

//인터페이스로도 튜플과 비슷하게 구현할 수 있기는 하다.
interface Tuple_13 {
    0: number;
    1: number;
    length: 2;
}
const t: Tuple_13 = [10,20];//정상

//그러나 인터페이스로 튜플과 비슷하게 구현하면 튜플에서 사용할 수 있는 concat 과 같은 메서드를 사용할 수 없다.
//그러므로 튜플은 type 키워드로 구현하는 것이 낫다.
//반면 인터페이스는 타입에 없는 몇 가지 기능이 있다.
//그 중 하나는 바로 '보강(augment)'이다.
//이번 아이템 처음에 등장했던 State_13 예제에 population 필드를 추가할 때 보강 기법을 사용할 수 있었다.
interface IState_13_1 {
    name: string;
    capital: string;
}
interface IState_13_1 {
    population: number
}
const wyoming_1: IState_13_1 = {
    name: 'Whoming',
    capital: 'Cheyenne',
    population: 500000
}//정상
//이 예제처럼 속성을 확장하는 것을 '선업 병합(declaration merging)'이라고 한다.
//선업 병합을 본 적이 없다면 매우 생소하게 느낄 것이다.
//이처럼 선언 병합이 필요한 경우에는 타입 대신 인터페이스를 사용해야 한다.
//타입은 기존 타입에 추가적이 보강이 없는 경우에만 사용해야 한다.

//결론
//타입과 인터페이스 중 어떤 것을 사용하느냐는
//프로젝트에서 일관되게 사용하고 있는 것을 선택하면 된다.
//중요한 것은 둘은 혼재해서 사용하는 것은 문제가 있다.
//API와 같은 확장성이 필요한 프로젝트는 확장 보강이 가능한 인터페이스를 사용하고
//내부 프로젝트의 경우는 타입이 좋겠다.