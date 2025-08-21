//p33~38
//아이템6. 편집기를 사용하여 타입 시스템 탐색하기

/*
타입스크립트를 설치하면 다음 두 가지를 실행할 수 있다.
 
 - 타입스크립트 컴파일러(tsc)
 - 단독으로 실행할 수 있는 타입스크립트 서버(tsserver)

add06, logMessage, foo, restOfPath, getElement, response 등의 코드에 마우스를 가져가면 
각각의 속성을 볼 수 있게 된다.

타입스크립트 설치로 인하여, 속성의 오류도 확인할 수 있으면서, 코딩의 진행에 도움을 주도록 이끌어준다.
*/


let num = 2;

function add06(a:number, b:number){
    return a+b;
}

function logMessage(message:string|null){
    if(message){
        message;
    }
}

const foo = {
    x: [1,2,3]
    , bar: {
        name: 'Fred'
    }
}

function restOfPath(path:string){
    return path.split('/').slice(1).join('/');
}


/*
function getElement(elOrId: string|HTMLElement|null):HTMLElement {
if(typeof elOrId === 'object'){
    return elOrId;
//  ~~~~~~ 
//  'HTMLElement | null' 형식은 'HTMLElement' 형식에 할당할 수 없습니다.
//  'null' 형식은 'HTMLElement' 형식에 할당할 수 없습니다.
}else if(elOrId === null){//type
    return document.body;
}else{
    const el = document.getElementById(elOrId);
    return el;
//  ~~~~~~
//  'HTMLElement | null' 형식은 'HTMLElement' 형식에 할당할 수 없습니다.
//  'null' 형식은 'HTMLElement' 형식에 할당할 수 없습니다.  
}
*/

//수정 예
function getElement(elOrId: string|HTMLElement|null):HTMLElement|null {
    if(typeof elOrId === 'object'){
        return elOrId;
    }else if(elOrId === null){//type
        return document.body;
    }else{
        const el = document.getElementById(elOrId);
        return el;
    }
}

// import fetch from 'node-fetch';
// const response_06 = fetch('http://example.com');

import axios from 'axios';
async function fetchData_06():Promise<void>{
    const response = await axios('http://vop.nicepay-2.co.kr:29008/');
    console.log(response);
}
fetchData_06();