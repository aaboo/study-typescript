//p9
//아이템2. 타입스트립트 설정 이해하기

/**
 * 타입스크립트 컴파일러는 언어의 핵심 요소에 영향을 미치는 몇 가지 설정을 포함하고 있다.
 * 타입스크립트 설정은 커맨드 라인을 이용하기보다는 tsconfig.json을 사용하는 것이 좋다.
 * 자바스크립트 프로젝트를 타입스크립트로 전환하는 게 아니라면 noImplicitAny를 설정하는 것이 좋다.
 * "undefined는 객체가 아닙니다" 같은 런타임 오류를 방지하기 위해 strictNullChecks를 설정하는 것이 좋다.
 * 타입스크립트에서 엄격한 체크를 하고 싶다면 strict 설정을 고려해야 한다.
 */

/*
tsconfig.json 파일의 위치는 프로젝트 루트에 있으며, 수십가지의 compileOptions가 존재한다.

그 내용 중 아래의 것들을 주로 사용하니 참고하자
    "target": "es2022",         //자바스크립트 버전 입력
    "strict": true,             //엄격한 타입체크 설정 여부 {true:설정, false:미설정}
    "noImplicitAny": true       //암시적으로 'any' 형식이 포함되는 것을 {true:불허용, false:허용}
    "strictNullCheck": true     //타입에 null 값을 허용{true:불허, false:허용}
    "rootDir": "./ts",          //컴파일시 기준 폴더 경로(이 설정 없으면 ./build 아래 폴더 생성이 되지 않음)
    "outDir": "./js",           //컴파일된 파일 저장경로
*/

/*
//noImplicitAny가 true일 경우 아래처럼 오류 발생
function add_02(a,b){
                ~ ~
                  'b' 매개 변수에는 암시적으로 'any' 형식이 포함됩니다.
    return a+b;
}
*/

//noImplicitany가 true일 경우 타입을 추가해 주어 오류 해결
function add_02a(a:any, b:any){
    return a+b;
}

/*
//strictNullCheck가 true일 경우 아래처럼 오류 발생
const x_02:number = null;
      ~~~~
      'null' 형식은 'number' 형식에 할당할 수 없습니다
*/

//strictNullCheck가 true일 경우 null을 타입 유니온하여 오류 해결
const x_02a:number|null = null;
const x_02b:number = NaN; //허용.

/*
//undefined로 union 할 경우라 할지라도, const는 초기값을 반드시 선언해야 한다. 
const x_02c:number|undefined;
      ~~~~~
      'const' declarations must be initialized.
*/
//안될 경우 let으로 설정해야 함. let으로 설정할 경우 undefined union도 필요없다.
let x_02d:number;