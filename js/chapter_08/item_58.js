"use strict";
//p287
//8장. 타입스크립트로 마이그레이션 하기
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
/*
처음 만드는 프로젝트는 타입스크립트로 사용하면 되지만, 오래되고 규모가 큰 자바스크립트 프로젝트를
타입스크립트로 마이그레이션 하는 것은 어려운 작업니다.

2017년의 한 조사에 따른면 깃헙(GitHub)에 있는 자바스크립트 프로젝트에서 발결된 버그의 15%는
타입스크립트를 사용했다면 컴파일 시점에서 미리 방지했을 수 있었을 거라고 한다. 또한
에어비앤비(AirBnb)에서 진행된 프로젝트들의 사후 분석(post-mortem) 6개월치를 조사해 보니,
발견된 버그의 38%가 역시 타입스크립트에서는 방지할 수 있었던 것들이라고 한다. 이 두기업의 사례를 들어
팀원들을 설득할 수 있을 것이다.

참고로 8장은 대부분 순수 자바스크립트 예제여서 타입스크립트 컴파일러에서는 오류가 발생할 수 있다.
타입 체크 설정을 해제(예를 들어, noImplicitAny를 false로)하여 타입 체크가 동작하지 않도록 하기 바란다.
*/
//p288
//아이템58. 모던 자바스크립트로 작성하기
/**
 * 타입스크립트 개발 환경은 모던 자바스크립트도 실행할 수 있으므로 모던 자바스크립트의 최신 기능들을
   적극적으로 사용하길 바란다. 코드 품질을 향상시킬 수 있고, 타입스크립트의 타입 추론도 더 나아진다.
 * 타입스크립트 개발 환경에서는 컴파일러와 언어 서비스를 통해 클래스, 구조 분해, async/await 같은
   기능을 쉽게 배울 수 있다.
 * 'use strict'는 타입스크립트 컴파일러 수준에서 사용되므로 코드에서 제거해야 한다.
 * TC39의 GitHub 저장소와 타입스크립트의 릴리스 노트를 통해 최신 기능을 확인할 수 있다.
 */
/*
타입스크립트는 타입 체크 기능 외에, 특정 버전의 자바스크립트로 컴파일 하는 기능도 가지고 있다.
"트랜스파일러(transplier)" 로 사용할 수 있다는 의미로 최신 버전에서부터 옛날 버전의 자바스크립트로
변환이 가능하다.

구버전의 코드를 최신 버전(모던 자바스크립트)로 바꾸는 작업을 먼저 한 후, 타입스크립트 전환을 추천한다.

아이템58은 모던 자바스크립트의 주요 기능 몇 가지를 간략히 다른다.
(옮긴이) 모던 자바스크립트 : 모던 자바스크립트는 최신 버전의 자바스크립트를 의미하며, 2021년 기준으로
ES2015(ES6) 버전부터 모던 자바스크립트라고 부르고 있다.

모던 자바스크립트의 새로운 기능들은 모두 배울만한 가치가 있지만, 타입스크립트를 도입할 때
가장 중요한 기능은 ECMAScript 모듈과 ES2015 클래스이다.
*/
/**
 * ECMAScript 모듈 사용하기
 * 프로토타입 대신 클래스 사용하기
 * var 대신 let/const 사용하기
 * for(;;) 대신 for-of 또는 배열 메서드 사용하기
 * 함수 표현식보다 화살표 함수 사용하기
 * 단축 객체 표현과 구조 분해 할당 사용하기
 * 함수 매개변수 기본값 사용하기
 * 저수준 프로미스나 콜백 대신 async/await 사용하기
 * 연관 배열에 객체 대신 Map과 Set 사용하기
 * 타입스크립트에 use strict 넣지 않기
 */
/* -------------------------------------------------------------
ECMAScript 모듈 사용하기

ES6(ES2015) 이전에는 여러 개의 <script> 태그를 사용하기, NodeJS의 require구문 등을 사용할 수 있었다.

ES6 부터는 import, export를 사용하는 ECMAScript모듈이 표준이 되어, 모듈 시스템화가 가능해 졌다.
ES6 모듈시스템을 사용하기 위해서는 프로젝트에 따라 웹팩(webpack)이나 ts-node 같은 도구가 필요하기도 하다.

CommonJS 모듈 시스템을 사용한 전형적인 예제이다.
*/
//a.js
const b_58 = require('./b_58a');
console.log(b_58.name);
//b.js
const name_58 = 'Module B_58';
//모던 자바스크립트의 ES 모듈로 변환하면 다음과 같다.
//a.ts
const b_58a = __importStar(require("./b_58a")); //./b_58a.js 파일 참조
console.log("b_58a.name", b_58a.name);
//b_58a.js
//export const name = 'Module B_58a';
/* -------------------------------------------------------------
프로토타입 대신 클래스 사용하기

이전에는 prototype 문법을 사용했지만, ES6부터는 class 문법을 사용할 수 있게 되었다.

클래스로 구현한 Person_58 객체가 문법이 간결하고 직관적이라며, 책에서는 class 문법을 권장한다.

//tsconfig.json에서 noImplicitAny:false 설정하여 볼 수 있음.
function Person_58(first, last){
    this.first = first;
    this.last = last;
}
Person_58.prototype.getName = function(){
    return this.first + ' ' + this.last;
}

const marie_58 = new Person_58('Marie', 'Curie');
const personName_58 = marie_58.getName();
*/
class Person_58a {
    constructor(first, last) {
        this.first = first;
        this.last = last;
    }
    getName() {
        return this.first + ' ' + this.last;
    }
}
const marie_58a = new Person_58a('Marie', 'Curie');
const personName_58a = marie_58a.getName();
/* -------------------------------------------------------------
var 대신 let/const 사용하기

**호이스팅(Hoisting)**은  JavaScript의 고유한 동작 방식으로, 변수선언, 함수선언이 해당 코드가 실행되기 전에
스코프의 맨 위로 끌어올려지는 것처럼 동작하는 현상을 말한다.

//var를 사용할 경우
console.log(x); // undefined >> 에러 검출 안됨
var x = 5;
console.log(x); // 5

//let이나 const를 사용할 경우
console.log(x); // UnCaught ReferenceError: x is not defined >> 에러 검출됨
let x = 5;

호이스팅 문제를 피하기 위해서 책에서는 var 대신 let과 const를 사용하라고 한다.

foo_58 함수를 호출하면 bar 함수의 정의가 호이스팅되어 가장 먼저 수행되기 때문에 bar 함수가 문제없이 호출되고
hello가 출력된다. 호이스팅은 실행순서를 예상히기 어렵게 만들고 직관적이지 않다.
*/
function foo_58() {
    bar();
    function bar() {
        console.log('hello');
    }
}
/*
function foo_58a(){
    bar();
    ~~~ 선언 전에 사용된 블록 범위 변수 'bar'입니다.

    const bar = ()=>{
        console.log('hello');
    }
}
*/
/* -------------------------------------------------------------
for(;;) 대신 for-of 또는 배열 메서드 사용하기
*/
var array_58 = [1, 2, 3, 4, 5, 6, 7];
for (var i = 0; i < array_58.length; i++) {
    const el = array_58[i];
    //...
}
//모던 자바스크립트에는 for-of 가 존재한다.
for (const el of array_58) {
    // ...
}
//인덱스 변수가 필요한 경우에는 forEach를 사용하면 된다.
array_58.forEach((el, index) => {
    //...
});
//for-in 문법도 존재하지만 몇 가지 문제점이 있기 때문에 사용하지 않는 것이 좋단다.(아이템16 참조)
/* -------------------------------------------------------------
함수 표현식보다 화살표 함수 사용하기

화살표 함수는 상위 스코프(scope)의 this를 유지해 준다


class Foo_58b {
    method(){
        console.log(this);
        [1,2].forEach(function(i){
            console.log(this); //tsconfig.json noImplicitThis:false 필요
        })
    }
}
const f_58b = new Foo_58b();
f_58b.method();
// strict 모드에서 Foo, undefined, undefined 를 출력
// non-strict 모드에서 Foo, window, window (!)를 출력

*/
class Foo_58c {
    method() {
        console.log(this);
        [1, 2].forEach(i => {
            console.log(this);
            [3, 4].forEach(i => {
                console.log(this);
            });
        });
    }
}
const f_58c = new Foo_58c();
f_58c.method();
//항상 Foo_58c {}, Foo_58c {}, Foo_58c {} 를 출력
/* -------------------------------------------------------------
단축 객체 표현과 구조 분해 할당 사용하기

객체에 관련해서는 간결하고 가독성이 좋은 모던 스타일의 지향하는 것으로 보인다.
*/
//객체의 새로운 속성을 살펴본다.
const x_58 = 1, y_58 = 2, z_58 = 3;
//위의 코드를 사용하여 객체를 만들 때는, pt_58 보다는 pt_58a 방식을 더 좋아한다.
const pt_58 = {
    x_58: x_58,
    y_58: y_58,
    z_58: z_58
};
const pt_58a = { x_58, y_58, z_58 };
//화살표 함수안에서 객체를 반환할 경우에는 () 괄호로 감싸야 한다.
['A', 'B', 'C'].map((char, idx) => ({ char, idx })); // [ {char:"A", idx:0}, {char:"B", idx:1}, {char:"C", idx:3} ]
//객체의 속성 중 함수를 축약하는 방법도 있다.
const obj_58 = {
    onClickLong: function (e) { },
    onClickCompact(e) { } //function을 뺀 방법도 가능하다.
    ,
    props_58: {
        a: "",
        b: ""
    }
};
//단축 객체 표현(compact object literal)의 반대는 객체 구조 분해(object destructuring)이다. 
const props_58a = obj_58.props_58;
const a_58b = props_58a.a;
const b_58b = props_58a.b;
//위의 코드를 아래처럼 표현할 수 있다.
const { props_58 } = obj_58;
//const { a, b } = props_58;
//극단적으로는 다음처럼 줄일 수도 있다.
//const { props_58: { a, b }} = obj_58; //위의 const { a, b } 에서 a,b가 중복사용 됨으로 주석처리함
//다만, 위의 방식은 a와 b는 변수 선언이 되지만, props_58는 되지 않으니 주의하자.
//구조 분해 문법에서는 기본값을 지정할 수도 있다. 
// let { a } = obj_58.props_58;
// if (a === undefined) a = 'default';
// 아래처럼 가능타.
let { a = 'default' } = obj_58.props_58;
//배열도 구조분해 할당이 가능하다.
const point_58 = [1, 2, 3];
const [x, y, z] = point_58;
const [, a_58c, b_58c] = point_58; //첫 번째 요소는 무시
//함수의 매개변수에도 구조 분해 문법을 사용할 수 있다.
const points_58 = [
    [1, 2, 3], [4, 5, 6]
];
points_58.forEach(([x, y, z]) => console.log(x + y + z)); //6, 15가 출력됨
//객체를 분해하면 문법이 간결해지고 변수를 사용할 때 실수를 줄일 수 있다고 하는데... 난 모르겠다.
/* -------------------------------------------------------------
함수 매개변수 기본값 사용하기
*/
function log_58(a, b) {
    console.log(a, b);
}
log_58("a"); //a, undefined
//구 자바스크립트에서는 기본값을 지정하기 위해 || 를 사용했지만
function parseNum_58(str, base) {
    base = base || 10;
    return parseInt(str, base);
}
//모던은 이것도 가능하다.
function parseNm_58a(str, base = 10) {
    return parseInt(str, base);
}
/* -------------------------------------------------------------
저수준 프로미스나 콜백 대신 async/await 사용하기
*/
function getJSON_58(url) {
    return fetch(url).then(response => response.json());
}
function getJSONCallback(url) {
    fetch(url).then(response => {
        console.log(response.json());
    });
}
//위의 두 개 함수를 async/await를 사용하면 callback 함수의 남용을 개선할 수 있다.
function getJSON_58a(url) {
    return __awaiter(this, void 0, void 0, function* () {
        const result = yield fetch(url);
        console.log(result.json());
    });
}
/* -------------------------------------------------------------
연관 배열에 객체 대신 Map과 Set 사용하기
*/
function countWords_58(text) {
    const counts = {};
    for (const word of text.split(/[\s,.]+/)) {
        counts[word] = 1 + (counts[word] || 0);
    }
    return counts;
}
//위의 함수는 별 문제가 없어보이지만, constructor 문구가 매개변수에 포함되면 문제가 발생한다.
//자바스크립트 자체 버그로 보여진다. 
console.log(countWords_58('Object have a constructor'));
/* 결과값
{
  Object: 1,
  have: 1,
  a: 1,
  constructor: '1function Object() { [native code] }'
}
*/
//Map, get/set을 사용하면
function countWords_58a(text) {
    const counts = new Map();
    for (const word of text.split(/[\s,.]+/)) {
        counts.set(word, 1 + (counts.get(word) || 0));
    }
    return counts;
}
console.log(countWords_58a('Object have a constructor'));
