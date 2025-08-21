//p216
//아이템42. 모르는 타입의 값에는 any 대신 unknown을 사용하기


/**
 * unknown은 any 대신 사용할 수 있는 안전한 타입이다. 어떠한 값이 있지만 그 타입을 알지 못하는 경우라면
   unknown을 사용하면 된다.
 * 사용자가 타입 단언문이나 타입 체크를 사용하도록 강제하려면 unknown을 사용하면 된다.
 * {}, object, unknown 의 차이점을 이해해야 한다.
 */

function parseYAML_42(yaml:string):any{
    const lines = yaml.split("\n");
    let result = {};
    lines.map(line => {
        if(line.trim() !== ""){
            const sp:string[] = line.trim().split(":");
            /*
            result[sp[0].trim()] = sp[1].trim();/*
            ~~~~~~~~~~~~~~~~~~~~
            'string' 형식의 식을 '{}' 인덱스 형식에 사용할 수 없으므로
            요소에 암시적으로 'any' 형식이 있습니다.
            */
        }
    });
    return result;
}
/*
아이템38 에서 설명했듯이 반환 타입으로 any를 사용하는 것은 좋지 않은 설계이다.

대신 parseYAML_42 를 호출한 곳에서 반환값을 원하는 타입으로 할당하는 것이 이상적이다.
*/
interface Book_42 {
    name: string;
    author: string;
}
const book_42:Book_42 = parseYAML_42(`
    name: Wuthering Heights
    author: Emily Bronte
`);
/*
그러나 함수의 반환값에 타입 선언을 강제할 수 없기 때문에, 호출한 곳에서 타입 선언을 생략하게 되면
book 변수는 암시적 any 타입이 되고, 사용되는 곳마다 타입 오류가 발생하게 된다.
*/
const book_42a = parseYAML_42(`
    name: Jane Eyre
    author: Charlotte Bronte
`);
alert(book_42a.title); //오류 없음, 런타임에 "undefined" 경고
book_42a('read');   //오류 없음, 런터임에 "TypeError: book_42a는 함수가 아닙니다." 예외 발생
/*
대신 parseYAML이 unknown 타입을 반환하게 만드는 것이 더 안전하다.
*/
function safeParseYAML_42(yaml:string):unknown {
    return parseYAML_42(yaml);
}
const book_42b = safeParseYAML_42(`
    name: The Tenat of Wildfell Hall
    author: Anne Bronte
`);
/*
alert(book_42b.title);
      ~~~~~~~~
      'book_42b'은(는) 'unknown' 형식입니다.

book_42b("read");
~~~~~~~~
'book_42b'은(는) 'unknown' 형식입니다.
*/
/*
unknown 타입을 이해하기 위해서는 할당 가능성의 관점에서 any를 생각해 볼 필요가 있다. any가 강력하면서도
위험한 이유는 다음 두 가지 특징으로부터 비롯된다.

  * 어떠한 타입이든 any 타입에 할당 가능하다.
  * any 타입은 어떠한 타입으로도 할당 가능하다. (never 타입은 제외)

'타입을 값의 집합으로 생각하기(아이템7)'의 관점에서, 한 집합은 다른 모든 집합의 부분 집합이면서 동시에
상위집합이 될 수 없기 때문에, 분명히 any는 타입 시스템과 상충되는 면을 가지고 있다. 이러한 점이 any의
강력함의 원천이면서 동시에 문제르ㄹ 일으키는 원인이 된다. 타입 체커는 집합 기반이기 때문에 any를 사용하면
타입 체커가 무용지물이 된다는 것을 주의해야 한다.

unknown 은 any 대신 쓸 수 있는 타입 시스템에 부합하는 타입니다. unknown 타입은 앞에서 언급함 any 의 
첫 번째 속성(어떠한 타입이든 unknown에 할당 가능)을 만족하지만, 두 번째 속성(unknown은 오직 unknown과
any 에만 할당 가능)은 만족하지 않는다. 반면 never 타입은 unknown과 정반대이다. 첫 번째 속성(어떤 타입도
never 에 할당할 수 없음)은 만족하지 않지만, 두 번째 속성(어떠한 타입으로도 할당 가능)은 만족한다.

한편 unknown 타입인 채로 값을 사용하면 오류가 발생한다. unknown 인 값에 함수 호출을 하거나 연산을 하려고
해도 마찬가지이다. unknown 상태로 사용하려고 하면 오류가 발생하기 때문에, 적절한 타입으로 변환하도록 강제
할 수 있다. 
*/
const book_42c = safeParseYAML_42(`
    name: Villette
    author: Charlotte Bronte
`) as Book_42;
/*
alert(book_42c.title);
               ~~~~~
               'Book_42' 형식에 'title' 속성이 없습니다.
book_42c("read");
~~~~~~~~
'Book_42' 형식에 호출 시그니처가 없습니다.
*/
/*
함수의 반환 타입인 unknown 그대로 값을 사용할 수 없기 때문에 Book_42 로 타입 단언을 해야 한다.
애초에 반환값이 Book 이라고 기대하며 함수를 호출하기 때문에 단언문은 문제가 되지 않는다. 그리고
Book_42 타입 기준으로 타입체크가 되기 때문에, unknown 타입 기준으로 오류를 표시했던 예제보다 오류의
정보가 더 정확하다.

다음으로 변수 선언과 관련된 unknown을 알아보겠다. 어떠한 값이 있지만 그 타입을 모르는 경우에 unknown 을
사용한다. 앞서 예로 든 parseXML_42 외에 다른 예시들도 있다. 예를 들어, GeoJSON 사양에서 Feature 의
properties 속성은 JSON 직렬화(serialization)가 가능한 모든 것을 담는 잡동사니 주머니(grab-bag) 같은
존재다. 그래서 예상할 수 없기 때문에 unknown을 사용한다.
*/
import { Geometry } from "geojson";

interface Feature_42 {
    id ?: string | number;
    geometry: Geometry;
    properties: unknown;
}
/*
타입 단언문이 unknown에서 원하는 타입으로 변환하는 유일한 방법은 아니다. instanceof를 체크한 후
unknown 에서 원하는 타입으로 변환할 수 있다.
*/
function processValue_42(val:unknown){
    if(val instanceof Date){
        val; //타입이 Date
    }
}
/*
또한 사용자 정의 타입 가드도 unknown에서 원하는 타입으로 변환할 수 있다.
*/
function isBook_42(val:unknown): val is Book_42 {
    return (
        typeof(val) === 'object'
        && val !== null
        && 'name' in val
        && 'author' in val
    );
}
function processValue_42a(val:unknown){
    if(isBook_42(val)){
        val; //타입이 Book_42
    }
}
/*
unknown 타입의 범위를 좁히기 위해서는 상당히 많은 노력이 필요하다. in 연산자에서 오류를 파하기 위해
먼저 val 이 객체임을 확인해야 하고, typeof null === 'object' 이므로 별도의 val 이 null 이 아님을
확인해야 한다.

가끔 unknown 대신 제너릭 매개변수가 사용되는 경우도 있다. 제너릭을 사용하기 위해 다음 코드처럼
safeParseYAML_42a 함수를 선언할 수 있다.
*/
function safeParseYAML_42a<T>(yaml:string): T {
    return parseYAML_42(yaml);
}
/*
그러나 앞의 코드는 일반적으로 타입스크립트에 좋지 않은 스타일이다. 제너릭을 사용한 스타일은 타입 단언문과 
달라 보이지만 기능적으로는 동일하다. 제너릭보다는 unknown 을 반환하고 사용자가 직접 단언문을 사용하거나
원하는 대로 타입을 좁히도록 강제하는 것이 좋다.

다음으로 단언문과 관련된 unknown 을 알아보겠다. 이중 단언문에서 any 대시 unknown 을 사용할 수도 있다.
*/
interface Foo_42{};
interface Bar_42{};
declare const foo_42: Foo_42;
let barAny = foo_42 as any as Bar_42;
let barUnk = foo_42 as unknown as Bar_42;
/*
barAny 와 barUnk 는 기능적으로 동일하지만, 나중에 두 개의 단언문을 분리하는 리팩터링을 한다면 
unknown 형태가 더 안전하다. any 의 경우는 분리되는 순간 그 영향력이 전염병처럼 퍼지게 된다. 그러나
unknown의 경우는 분리되는 즉시 오류를 발생하게 되므로 더 안전하다.

마지막으로 unknown 과 유사하지만 조금 다른 타입들도 알아보겠다. 이번 아이템에서 unknown 에 대해서
설명한 것과 비슷한 방식으로 object 또는 {} 사용하는 코드들이 존재한다. object 또는 {} 를 사용하는
방법 역시 unknown 만큼 범위가 넓은 타입이지만, unknown 보다는 범위가 약간 좁다.

  * {} 타입은 null 과 undefined 를 제외한 모든 값을 포함한다.
  * object 타입은 모든 비기본형(non-primitive) 타입으로 이루어진다. 여기에는 true 또는 12 또는
    "foo_42"가 포함되지 않지만 객체와 배열은 포함된다.

unknown 타입이 도입되기 전에는 {} 가 더 일반적으로 사용되었지만, 최근에는 {} 를 사용하는 경우가
꽤 드물다. 정말로 null 과 undefined 가 불가능하다고 판단되는 경우에만 unknown 대신 {} 를 사용하면 된다.
*/
