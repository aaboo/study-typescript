# 타입스크립트 테스트
타입스크립트를 기존 프로젝트에 적용하기 위한 사전 테스트입니다. **"Effective TypeScript"** 라는 서적의 내용을 참조하여 테스트 코드를 작성해 보았습니다.(시작일시: 2024-07-30)

## 1. 프로젝트 폴더 생성 및 이동
    D:\VANDEV2WEB\workspace\HTML\typeScript

## 2. TypeScript 설치
    npm install typescript --save-dev

## 3. TypeScript 전용 프로젝트 초기화
    npx tsc --init
tsconfig.json 파일 생성됨.

## 4. tsconfig.json 설정 추가
```json
{
  "compilerOptions": {
    /* Language and Environment */
    "target": "ES6",// "es2022"
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    /* Type Checking */
    "strict": true, 
    "skipLibCheck": true                                 /* Skip type checking all .d.ts files. */

    /* 추가한 설정 */
    , "baseUrl": "./"
    , "rootDir": "./ts"                                 /* TS 소스파일 경로 */
    , "outDir": "./js"                                  /* 컴파일된 파일 저장경로 */
    , "typeRoots": ["types", "node_modules/@types"]
    , "experimentalDecorators": true                    /* item_53.ts 파일에서 예제 사용*/
    , "module": "CommonJS" //"ES6","esnext","CommonJS"
    , "allowJs": true
    //, "noImplicitAny": false                          /* item_58.ts 파일에서 예제 사용 */
    //, "noImplicitThis": false                         /* item_58.ts 파일에서 예제 사용 */
  }
}

```

컴파일을 하게 되면 /ts 폴더에 있는 **.ts** 파일을 /js 폴더에 **.js** 파일로 만들어 준다. 

여기서 **rootDir:"./ts"** 설정은 **./js** 에 **./ts** 와 동일한 폴더구조로 만들어 주는 역할을 한다.
(rootDir 설정이 없을 경우 폴더 없이 .js 파일만 생성됨)

## 5. 컴파일과 실시간 컴파일
 - 컴파일
    ```bash
    npx tsc
    ```
 - 실시간 컴파일
    ```bash
    npx tsc --watch
    ```
 - 타입스크립트 실행
   
   ```bash
   #1. 타입스크립트 자체실행하는 방법
   cd /workspace/HTML/typeScript

   npm install ts-node
   npx ts-node ./ts/chapter_01/item_01.ts

   #2. NodeJS로 실행하는 방법(컴파일된 .js 파일을 실행하다.)
   node ./js/chapter_01/item_01.js
   ```
타입스크립트는 `서버`, `브라우저`, `모바일` 의 실행환경에서 사용하는 것이기 때문에 위의 타입스크립트의 실행결과는 실행환경에 따라 다르게 나타날 수 있으니 주의 하자.


