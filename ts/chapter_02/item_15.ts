//p84
//아이템 15. 동적 데이터에 인덱스 시그니처 사용하기

/**
 * 런타임 때까지 객체의 속성을 알 수 없을 경우에만(예를 들어 CSV파일에서
    로드하는 경우) 인덱스 시그니처를 사용한다.
 * 안전한 접근을 위해 인덱스 시그니처의 값 타입에 undefined를 추가하는
    것을 고려한다.
 * 가능하면 interface, Record, 매핑된 타입 같은 인덱스 시그니처보다 정확한
    타입을 사용하는 것이 좋다.
*/

//javascript의 장점 중 하나는 객체를 생성하는 문법이 간단하다는 것이다.
const rocket_15 = {
    name: 'Falcon 9',
    variant: 'Block 5',
    thrust: '7,607 kN'
}
//javascript 객체는 문자열 key를 타입의 값에 관계없이 매핑한다.
//typescript에서는 타입에 '인덱스 시그니처'를 명시하여 유연하게 사용가능하다.
type Rocket_15_1 = { [property:string]: string }; //인덱스 시그니처
const rocket_15_1:Rocket_15_1 = {
    name: 'Falcon 9',
    variant: 'v1.0',
    thrust: '4,940 kN'
} //정상
//언뜻 인덱스 시그니처 방식이 유용해 보이긴 하지만, 함정이 있다.
/**
 * 잘못된 key를 포함해 모든 키를 허용한다. name 대신 Name으로 작성해도 유효한  Rocket_15_1 타입이 된다.
 * 특정 키가 필요하지 않다. {}도 유효한 Rocket_15_1 타입이다.
 * Key마다 다른 type을 가질 수 없다. 예를 들어, thrust는 string이 아니라 number여야 할 수도 있다.
 * typescript 언어 서비스는 다음과 같은 경우에 도움이 되지 못한다.
    name:을 입력할 때, key는 무엇이든 가능하기 때문에 자동 완성 기능이 동작하지 않는다.
 */
//결론은 인덱스 시그니처는 부정확하므로 더 나은 방법을 찾아야 한다.
//아래와 같이 interface 처럼 말이다.
interface Rocket_15_2 {
    name: string;
    variant: string;
    thrust_kN: number;
}
const falconHeavy:Rocket_15_2 = {
    name: 'Falcon Heavy',
    variant: 'v1',
    thrust_kN: 15_200
}

//인덱스 시그니처는 동적 데이터를 표현할 때 사용한다.
//예를 들어 CSV 파일처럼 헤더 행(row)에 열(column) 이름이 있고,
//데이터 행을 열 이름과 값으로 매핑하는 객체로 나타내고 싶은 경우처럼 말이다.
function parseCSV(input:string):{[columnName:string]:string}[]{
    const lines = input.split('\n');
    const [header, ...rows] = lines;
    const headerColumns = header.split(',');
    return rows.map(rowStr => {
        const row:{[columnName:string]:string} = {};
        rowStr.split(',').forEach((cell, i)=>{
            row[headerColumns[i]] = cell;
        })
        return row;
    });
}
//이와 같이 일반적인 상황에서 열 이름이 무엇인지 미리 알 방법이 없을 경우
//인덱스 시그니처를 사용한다. 하지만, 열 이름을 알고 있는 경우라면 미리
//선언해 둔 타입의 단언문을 사용하자.
interface ProductRow_15 {
    productId: string;
    name: string;
    price: string;
}
declare let csvData: string;
const products = parseCSV(csvData) as unknown as ProductRow_15[];
//물론 선언해 둔 열들이 런타임에 실제로 일치한다는 보장은 없다.
//이 부분이 걱정된다면 값 타입에 undefined를 추가할 수 있다.
function safeParseCSV(input:string):{[columnName:string]:string|undefined}[]{
    return parseCSV(input);
}
//이제 모든 열의 undefined 여부를 체크해야 한다.
const rows = parseCSV(csvData);
const prices:{[product:string]:number} = {};
for(const row of rows){
    prices[row.productId] = Number(row.price);
}
//undefined가 추가되었기에 체크 조건을 한 번 더해야 하는 번거루움은 발생한다.
const safeRows = safeParseCSV(csvData);
/* 
for(const row of safeRows){
    prices[row.productId] = Number(row.price);
           ~~~~~~~~~~~~~ : 'undefined' 형식을 인덱스 형식으로 사용할 수 없습니다.ts(2538)
}
 */
//연관배열(associative array)의 경우, 객체에 인덱스 시그니처를 사용하는
//대신 Map 타입을 사용하는 것을 고려할 수 있다. 이는 프로토타입 체인과
//관련된 유명한 문제를 우회한다. 구체적인 예시는 아이템 58에서...

//어떤 타입에 가능한 필드가 제한되어 있는 경우라면 인덱스 시그니처 모델링을
//사용하지 말아야 한다. 예를들어 A,B,C,D 같은 key가 있지만, 얼마나 많이
//있는지 모른다면 선택적 필드 또는 유니온 타입으로 모델링하면 된다.
interface Row_15_1{ [column:string]:number } //너무 광범위
interface Row_15_2{ a:number; b?:number; c?:number; d?:number } //최선
type Row15_3 = 
    | {a:number;}
    | {a:number; b:number;}
    | {a:number; b:number; c:number}
    | {a:number; b:number; c:number; d:number} //가장 정확하지만 번거로움
//string 타입이 너무 광범위해서 인덱스 시그니처를 사용하는 데 문제가 있다면,
//두 가지 다른 대안을 생각해 볼 수 있다.
//첫 번째, Record를 사용하는 방법이다.
//Record는 key 타입에 유연성을 제공하는 제너릭 타입이다.
//특히, string의 부분 집합을 사용할 수 있다.
type Vec3D_15_1 = Record<'x'|'y'|'z', number>;
/*
Type Vec3D_15_1 = {
    x: number;
    y: number;
    z: number;
}
*/
//두 번째, 매핑된 타입을 사용하는 방법이다. 매핑된 타입은 key마다 별도의
//타입을 사용하게 해 준다.
type Vec3D_15_2 = {[k in 'x'|'y'|'z']:number};
/*
Type Vec3D_15_2 = {
    x: number;
    y: number;
    z: number;
}
*/
type ABC_15 = {[k in 'a'|'b'|'c']: k extends 'b'?string:number};
/*
Type ABC15 = {
    a: number;
    b: string;
    c: number;
}
*/