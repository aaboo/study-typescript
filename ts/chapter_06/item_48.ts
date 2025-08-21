//p239
//아이템48. API 주석에 TSDoc 사용하기

/**
 * 익스포트된 함수, 클래스, 타입에 주석을 달 때는 JSDoc/TSDoc 형태를 사용합시다. JSDoc/TSDoc 형태의 주석을 달면 편집기가 주석 정보를 표시해 준디ㅏ.
 * @param, @returns 구문과 문서 서식을 위해 마크다운을 사용할 수 있다.
 * 주석에 타입 정보를 포함하면 안 된다.
 */

//인사말을 생성한다. 결과는 보기 좋게 꾸며진다.
function greet_48(name:string, title:string){
    return `Hello ${title} ${name}`;
}
/*
위 함수의 앞부분에 주석이 있어서 함수가 어떤 기능을 하는지 쉽게 알 수는 있으나, 사용자를 위한 문서라면
JSDoc 스타일의 주석으로 만드는 것이 좋다.
*/

/** 인사말을 생성한다. 결과는 보기 좋게 꾸며진다. */
function greetJSDoc_48(name:string, title:string){
    return `Hello ${title} ${name}`;
}
/*
대부분의 편집기는 함수에 붙어 있는 JSDoc스타일의 주석을 툴팁으로 표시해 주기 때문이다.

(함수의 이름에 마우스를 올려놓으면 아래와 같이 툴팁이 표시된다.)

인라인 편집기 툴팁
    function greet_48(name: string, title: string): string
    익스포트된 함수, 클래스, 타입에 주석을 달 때는 JSDoc/TSDoc 형태를 사용합시다. JSDoc/TSDoc 형태의 주석을 달면 편집기가
    주석 정보를 표시해 준ㄷ.

    @param — ,

    @returns
    구문과 문서 서식을 위해 마크다운을 사용할 수 있다. 주석에 타입 정보를 포함하면 안 된다.

JSDoc 편집기 툴팁
    function greetJSDoc_48(name: string, title: string): string
    인사말을 생성한다. 결과는 보기 좋게 꾸며진다.
*/
/*
타입스크립트 언어 서비스가 JSDoc 스타일을 지원하기 때문에 적극적으로 활용하는 것이 좋다. 만약 공개 API에 
주석을 붙인다면 JSDoc 형태로 작성해야 한다. JSDoc에는 @param과 @returns 같은 일반적 규칙을 사용할 수 있다.
한편 타입스크립트 관점에서는 TSDoc이라고 부르기도 한다.
*/

/**
 * 인사말을 생성한다.
 * @param name 인사할 사람의 이름
 * @param title 그 사람의 칭호
 * @returns 사람이 보기 좋은 형태의 인사말
 */
function greetFullTSDoc_48(name:string, title:string){
    return `Hello ${title} ${name}`;
}

/*
@param과 @returns를 추가하면 함수를 호출하는 분분에서 각 매개변수와 관련된 설명을 보여준다.

    function greetFullTSDoc(name: string, title: string): string
    인사말을 생성한다.

    @param name — 인사할 사람의 이름

    @param title — 그 사람의 칭호

    @returns — 사람이 보기 좋은 형태의 인사말
*/

/*
타입 정의에 TSDoc을 사용할 수도 있다.
*/

interface Vector3D_48{
    x:number;
    y:number;
    z:number;
}

/** 특정 시간과 장소에서 수행된 측정 */
interface Measurement_48 {
    /** 어디에서 측정되었나? */
    position: Vector3D_48;
    /** 언제 측정되었나? epoch에서부터 초 단위로 */
    time: number;
    /** 측정된 운동량 */
    momentum: Vector3D_48;
}

/*
Measurement_48 객체의 각 필드에 마우스를 올려보면 필드별로 설명을 볼 수 있다. 

    interface Measurement_48
    특정 시간과 장소에서 수행된 측정

    (property) Measurement_48.position: Vector3D_48
    어디에서 측정되었나?

    (property) Measurement_48.time: number
    언제 측정되었나? epoch에서부터 초 단위로

    (property) Measurement_48.momentum: Vector3D_48
    측정된 운동량
*/

/*
TSDoc 주석은 마크다운(markdown) 형식으로 꾸며지므로 굵은 글씨, 기울임글씨, 글머리기호 목록을 사용할 수 있다.
*/

/**
 * 이 *interface*는 **세 가지** 속성을 가진다.
 * * x
 *      - y
 *          + z
 */
interface Vector3D_48a {
    x: number;
    y: number;
    z: number;
}

/*
    interface Vector3D_48a
    이 interface는 세 가지 속성을 가진다.

    ● x
        ○ y
            ■ z
*/

/**
 * 이 *interface*는 **세 가지** 속성을 가진다.
 * @param x x좌표값
 * @param y y좌표값
 * @param z z좌표값
 * @returns number
 */
function Vector3DFunc_48a(x:number, y:number, z:number) {
    return Math.sqrt(x*y*z);
}

/*
    function Vector3DFunc_48a(x: number, y: number, z: number): number
    이 interface는 세 가지 속성을 가진다.

    @param x — x좌표값

    @param y — y좌표값

    @param z — z좌표값

    @returns — number
*/

/*
주석을 수필처럼 장황하게 쓰지 않도록 주의해야 한다. 훌츙한 주석은 간단히 요점만 언급한다.

JSDoc에는 타입 정보를 명시하는 규칙(@param {string} name ...)이 있지만, 타입스크립트에서는 타입 정보가
코드에 있기 때문에 TSDoc에서는 타입 정보를 명시하면 안된다(아이템30)
*/