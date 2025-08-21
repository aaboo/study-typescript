"use strict";
//p189
//아이템35. 데이터가 아닌, API와 명세서를 보고 타입 만들기
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * 코드의 구석 구석까지 타입 안전성을 얻기 위해 API 또는 데이터 형식에 대한 타입 생성을 고려해야 한다.
 * 데이터에 드러나지 않는 예외적인 경우들이 문제가 될 수 있기 때문에 데이터보다는 명세서로부터
   코드를 생성하는 것이 좋다.
 */
/*
이 장의 설명은 예제를 실행하기 어렵고, 이해가 어려워, ChatGTP의 설명으로 대체하고자 한다.
*/
/*
TypeScript에서 외부 라이브러리 타입을 사용하는 방법은 크게 두 가지로 나뉜다.

    1. 라이브러리에 타입 정의가 포함된 경우
    2. 타입 정의 파일을 별도로 설치해야 하는 경우

아래에서 각각의 경우를 설명하겠다.
*/
/*******************************************************************
1. 타입 정의가 포함된 라이브러리 사용
********************************************************************

예시 실행을 위해 아래 모듈을 bash 터미널에서 설치한다.

    cd /d/VANDEV2WEB/workspace/HTML/typeScript
    npm install axios

*/
/*
axios는 타입스크립트 타입 정의가 내장되어 있는 라이브러리이다.
타입스크립트 코드에서 바로 사용할 수 있다.
*/
const axios_1 = __importDefault(require("axios"));
function fetchData_35() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield axios_1.default.get('https://api.example.com/data');
        console.log(response.data);
    });
}
/*
response의 타입은 axios에서 정의된 내장 타입인 AxiosResponse로 명시적으로 개발자가 정의를 내릴 수 있다.
그리고, 아래와 같이 타입을 따로 정의해 주지 않아도 response의 타입이 자동으로 추론된다.
*/
function fetchData_35a() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield axios_1.default.get('https://api.example.com/data');
        console.log(response.data); //타입이 AxiosResponse<any, any>
    });
}
/*******************************************************************
2. 타입 정의 파일을 별도로 설치해야 하는 경우
********************************************************************
일부 JavaScript 라이브러리는 타입스크립트 타입 정의를 포함하지 않는다. 이 경우, 타입 정의 파일을
별도로 설치해야 한다.

2.1 타입 정의 설치
TypeScript 커뮤니티에서는 타입 정의를 별도로 관리하기 위해 @Types 패키지를 제공한다.
@Types 네임스페이스 아래에 있는 패키지를 설치하면 된다.

예시: lodash
lodash는 JavaScript 라이브러리이며, 타입 정의가 포함되어 있지 않는다. 타입 정의 파일을 설치해야 한다.
(아이템27 예제를 위해 설치되어 있음)

    npm intall lodash
    npm install --save-dev @types/lodash

*/
const lodash_1 = __importDefault(require("lodash"));
const numbers_35 = [1, 2, 3, 4, 5];
const maxNumber_35 = lodash_1.default.max(numbers_35);
console.log(maxNumber_35); //maxNumber_35 타입이 number | undefined 로 추론된다.
/*
2.2 타입 정의 확인
타입 정의를 제공하는 라이브러리인지 확인하려면
 - npmjs.com 에서 라이브러리를 검색하여 @types 패키지가 있는지 확인
 - DefinitelyTyped GitHub 리파지토리를 확인:
   https://github.com/DefinitelyTyped/DefinitelyTyped >> 라이브러리를 @Type으로 지원을 위한 컨트롤타워
*/
/*******************************************************************
3. 직접 타입 정의
********************************************************************
라이브러리의 API를 이해하고 타입을 직접 작성할 수도 있다.

예시: my-library_35
types/my-library_35.d.ts 파일을 만들고 다음과 같이 코딩하였다.

    declare module 'my-library_35' {
        export function myFunction_35(param:string):number;
    }

*/
const my_library_35_1 = require("my-library_35"); // types/my-library.d.ts 파일을 작성하였음.
const result = (0, my_library_35_1.myFunction_35)('test'); //result 의 타입이 number
/*******************************************************************
4. 추가 팁
********************************************************************
  * 타입 확인 도구: VSCode에서 라이브러리의 타입을 확인하려면 Ctrl (Windows) 또는 Cmd (Mac)를 누르고
    함수나 객체를 클릭하면 된다.
  * 타입추론 활용: 외부 라이브러리의 타입을 명시적으로 지정하지 않아도, TypeScript는 대부분 자동으로
    타입을 추론한다. 그러나 복잡한 API를 사용할 경우 타입을 명시하는 것이 좋다.
  * 타입 정리: 복잡한 프로젝트에서는 외부 라이브러리 타입을 types/ 폴더에 모아서 관리하면 유지보수에 좋다.
*/ 
