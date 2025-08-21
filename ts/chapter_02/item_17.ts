//p93
//아이템 17. 변경 관련된 오류 방지를 위해 readonly 사용하기
/**
 * 만약 함수가 매개변수를 수정하지 않는다면 readonly로 선언하는 것이 좋습니다. 
    readonly 매개변수는 인터페이스를 명확하게 하며, 매개변수가 변경되는 것을 방지합니다.
 * readonly를 사용하면 변경하면서 발생하는 오류를 방지할 수 있고, 변경이 발생하는 코드도
    쉽게 찾을 수 있습니다.
 * const와 readonly의 차이를 이해해야 합니다.
 * readonly는 얕게 동작한다는 것을 명심해야 합니다.
 */

//다음은 삼각수(triangular number, 1, 1+2, 1+2+3...)를 출력하는 코드입니다.
function printTriangles17(n:number){
    const nums:number[] = [];
    for(let i=0; i<n; i++){
        nums.push(i);
        console.log(arraySum17(nums));
    }
}
function arraySum17(arr:number[]){
    let sum = 0, num;
    while((num=arr.pop())!==undefined){
        sum += num;
    }
    return sum;
}
//위의 코드를 실행해보자
//printTriangles17(5);
/*결과값
0
1
2
3
4
*/

//예상 결과값은 아래와 같았다.
/*
0
1
3
6
10
*/
//arraySum 함수에서 arr.pop()을 하게 되면 arr의 마지막 순서 값을 출력하고, 삭제해 버리기 때문에
//함수를 다시 수정해준다.
function printTriangles17_1(n:number){
    const nums:number[] = [];
    for(let i=0; i<n; i++){
        nums.push(i);
        console.log(arraySum17_1(nums));
    }
}
function arraySum17_1(arr:number[]) {
    let sum = 0, num;
    for(const num of arr){
        sum += num;
    }
    return sum;
}
printTriangles17_1(5);
//예상과 같이 올바로 수정되었다.

//arr.pop()을 유지했을 때, readonly 접근 제어자 사용
/*
function arraySum17_2(arr:readonly number[]) {
    let sum = 0, num;
    while((num = arr.pop())!==undefined){
        //           ~~~'readonly number[]' 형식에 'pop' 속성이 없습니다.ts(2339)
        sum += num;
    }
    return sum;
}
*/
//readonly를 사용하면 타입체커가 오류를 출력한다.
//readonly number[] 타입과 number[] 타입이 구분되는 몇 가지 특징이 있다.
/**
 * 배열의 요소를 읽을 수 있지만, 쓸 수는 없다.
 * length를 읽을 수 있지만, 바꿀 수는 없다.
 * 배열을 변경하는 pop을 비롯한 다른 메서드를 호출할 수 없다. 
*/

//readonly 타입은 변경가능한 변수에 할당 할 수 없다.
const a17: number[] = [1,2,3];
const b17: readonly number[] = a17;
/* 
const c17: number = b17;
//    ~~~'readonly number[]' 형식은 'number' 형식에 할당할 수 없습니다.ts(2322)
 */
//매개변수를 readonly로 선언하면 다음과 같은 일이 생긴다.
/**
 * typescript는 매개변수가 함수 내에서 변경이 일어나는지 체크한다.
 * 호출하는 쪽에서는 함수가 매개변수를 변경하지 않는다는 보장을 받게 된다.
 * 호출하는 쪽에서 함수에 readonly 배열을 매개변수로 넣을 수 있다.
 */

//이번에 소설내용의 빈 줄을 기준으로 단락을 나누는 기능을 구현해 보겠다.
const paragraphs = `
Frankenstein; or, The Modern Prometheus
by Mary Shelley

You will rejoice to hear that no disaster has accomplained the commencement of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday, and my first task is to assure my dear sister of my welfare and incresing confidence in the success of my undertaking.

I am already far north of Lonodon, and as I walk in the streets of Petersburgh, I feel a cold nothern breeze play upon my cheeks, which braces my nerves and fills me with delight.
`
function parseTaggedText(lines:string[]):string[][]{
    const paragraphs:string[][] = [];
    const currPara:string[] = [];

    const addParagraph = ()=>{
        if(currPara.length){
            paragraphs.push(currPara);
            currPara.length = 0; //배열을 비움
        }    
    };

    for(const line of lines){
        if(!line){
            addParagraph();
        }else{
            currPara.push(line);
        }
    }
    addParagraph();
    return paragraphs;
}
console.log(parseTaggedText(paragraphs.split('\n'))); //결과값 [ [],[],[] ]
//위의 결과값은 오류로 원인은 
/*
paragraphs.push(currPara);
currPara.length = 0; //배열을 비움
*/
//위의 코드로부터 출발되었다.
//currPara.length = 0;로 currPara가 비워지면서 paragraphs.push(currPara); 까지 지워지기 때문

//readonly 접근 제어를 추가해 보겠다.
//function parseTaggedText17(lines:string[]):readonly string[][]{
function parseTaggedText17(lines:string[]):(readonly string[])[]{
    //const paragraphs:readonly string[][] = [];
    const paragraphs:(readonly string[])[] = [];
    //const currPara: string[] = []; //==> const는 상수이므로 아래 currPara = [] 에 오류 발생하여 수정
    let currPara: readonly string[] = [];

    const addParagraph = ()=>{
        if(currPara.length){
            //paragraphs.push(currPara);
            //         ~~~~'readonly string[][]' 형식에 'push' 속성이 없습니다.ts(2339)   
            paragraphs.push(currPara as string[]);         
            //currPara.length = 0;
            //       ~~~~~~읽기 전용 속성이므로 'length'에 할당할 수 없습니다.ts(2540)
            currPara = []; //배열을 비움
        }    
    };

    for(const line of lines){
        if(!line){
            addParagraph();
        }else{
            currPara.concat([line]); //currPara.push(line)을 concat으로 수정하였다.
        }
    }
    addParagraph();
    return paragraphs;
//  ~~~~~~(readonly string[])[]' 형식은 'readonly string[][]' 형식에 할당할 수 없습니다.
//  'readonly string[]' 형식은 'readonly'이며 변경 가능한 형식 'string[]'에 할당할 수 없습니다.ts(2322)
}
//readonly를 사용할 경우, 여러 시행착오를 거쳐야만 했다. 
//paragraphs.push나 currPara=[], currPara.concat() 에서 메서드를 변경하였는데
//복잡도가 매우 높아진다. 극도로 신경쓸 것이 많아진다.

//readonly는 얕게(shallow) 동작한다.
const dates_17: readonly Date[] = [new Date()];
//dates17.push(new Date()); //오류
//        ~~~~'readonly Date[]' 형식에 'push' 속성이 없습니다.ts(2339)
dates_17[0].setFullYear(2037); //정상
//배열이 readonly라 할지라도 그 배열 안의 객체는 readonly가 아니다.

//Readonly 제너릭에도 해당된다.
interface Outer_17 {
    inner:{
        x: number;
    }
}
const o_17: Readonly<Outer_17> = {inner:{x:0}};
//o_17.inner = {x:1}; //오류
//    ~~~~~ : 읽기 전용 속성이므로 'inner'에 할당할 수 없습니다.ts(2540)
o_17.inner.x = 1; //정상

//Readonly 제너릭 부연설명이다.
type T_17 = Readonly<Outer_17>;
//T17은 아래와 같아진다.
/*
Type T17 = {
    readonly inner:{
        x:number;
    }
}
*/

//얕은(shallow) readonly 대신 깊은(deep) readonly와 같이 쓰려면 아래와 같이 쓴다.
//인덱스 시그니쳐로 readonly 설정하는 방식이다.
let obj_17: {readonly [k:string]: number} = {};
//또는 Readonly<{[k:string]:number}>
//obj17.hi = 45; //오류
//~~~~~~~~'{ readonly [k: string]: number; }' 형식의 인덱스 시그니처는 읽기만 허용됩니다.ts(2542)

//하지만 이도 결국은 얕은 복사 수준일 뿐이다.
//(...)를 사용하면 readonly로 되었다 할지라도 수정을 할 수 있다.
obj_17 = {...obj_17, hi:12}; //정상
obj_17 = {...obj_17, bye:34}; //정상
