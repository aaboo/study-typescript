//p224
//아이템44. 타입 커버리지를 추적하여 타입 안전성 유지하기

/**
 * noImplicitAny가 설정되어 있어도, 명시적 any 또는 서드파티 타입 선언(@types)를 통해 any 타입은
   코드 내에 여전히 존재할 수 있다는 점을 주의해야 한다.
 * 작성한 프로그램의 타입이 얼마나 잘 선언되었는지 추적해야 한다. 추적함으로써 any의 사용을 줄여 나갈
   수 있고 타입 안전성을 꾸준히 높일 수 있다.
 */

/*
이번 장에 설명중인 type-coverage 모듈은 새로 설치해야 한다.
터미널에서 npx type-coverge 를 실행하면 자동으로 설치여부를 묻고, 'y' 로 설치하니 아래처럼 실행되었다.
(중간에 지원되지 않는 모듈이 있지만, 기능상 문제는 없어 보인다.)

   npx type-coverage
   Need to install the following packages:
     type-coverage
   Ok to proceed? (y) y
   npm WARN EBADENGINE Unsupported engine {
    npm WARN EBADENGINE   package: 'minimatch@10.0.1',
    npm WARN EBADENGINE   required: { node: '20 || >=22' },
    npm WARN EBADENGINE   current: { node: 'v16.14.0', npm: '8.3.1' }
    npm WARN EBADENGINE }
    (3279 / 3351) 97.85%
    type-coverage success.

이후 npx type-coverage 명령은 설치과정 없이 바로 사용률이 표현되었다.
*/

/*
noImplicityAny를 설정하고 모든 암시적 any 대신 명시적 타입 구문을 추가해도 any 타입과 관련된 문제들
로부터 안전하다고 할 수는 없다. any 타입이 여전히 프로그램 내에 존재하 ㄹ수 있는 두 가지 경우가 있다.

  * 명시적 any 타입
    아이템38과 아이템39의 내용에 따라 any 타입의 범위를 좁히고 구체적으로 만들어도 여전히 any 타입이다.
    특히 any[]와 {[key:string]:any} 같은 타입은 인덱스를 생성하면 단순 any가 되고 코드 전반에 영향을
    미친다.

  * 서드파티 타입 선언
    이 경우는 @types 선언 파일로부터 any 타입이 전파되기 때문에 특별히 조심해야 한다. noImplicitAny를
    설정하고 절대 any를 사용하지 않았다 하더라도 여전히 any 타입은 전반에 영향을 미친다.

any 타입은 타입 안전성과 생산성에 부정적 영향을 미칠 수 있으므로(아이템5), 프로젝트에서 any의 개수를
추첮하는 것이 좋다. npm의 type-coverage 패키지를 활용하여 any를 추적할 수 있는 ㅁㅕㅊ 가지 방법이 있다.

    $ npx type-coverage
    (3279 / 3351) 97.85%
    type-coverage success.
  
결과를 통해 이 프로젝트의 3,351개 심벌 중 3,279개(97.85%)가 any가 아니거나 any의 별칭이 아닌 타입을 
가지고 있음을 알 수 있다. 실수로 any 타입이 추가된다면, 백분율(percentage)이 감소하게 된다.

앞 결과의 백분율은 5장의 다른 아이템들에서 소개한 조언들을 얼마나 잘 따랐는지에 대한 점수라고 할 수 있다.
그러므로 점수를 추적함으로써 시간이 지남에 따라 코드의 품질을 높일 수 있다. 

타입 커버리지 정보를 수집해 보는 것도 유용할 수 있다. type-coverage를 실행할 때 --detail 플래그를 붙이면,
any 타입이 있는 곳을 모두 출력해 준다.

    $ npx type-coverage --detail
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_01\item_04.ts:14:24: p
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_01\item_04.ts:14:38: p
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_01\item_04.ts:14:40: first
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_01\item_04.ts:14:49: p
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_01\item_04.ts:14:51: last
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_02\item_07.ts:96:35: val
    ...
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_05\item_42.ts:49:7: book_42a
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_05\item_42.ts:49:16: title
    D:\VANDEV2WEB\workspace\HTML\typeScript\src\chapter_05\item_42.ts:50:1: book_42a
    (3279 / 3351) 97.85%
    type-coverage success.

이것을 조사해 보면 미처 발견하지 못한 any의 근원지를 찾을 수도 있다. 

코드에 any가 남아 있는 이유는 다양하다. 오류를 간단히 해결하기 위해 종종 명시적으로 any를 선언했을 수 있다.
타입 오류가 발생했지만 해결하는 데 시간을 쏟고 ㅇ싶지 않았을 수도 있다. 또는 아직까지 타입을 제대로 작성하지 
못했을 수도 있다. 아니면 급하게 작업하느라 any인 채로 놔두었을 수도 있다. 

any가 등장하는 몇 가지 문제와 그 해결책을 살펴보겠다.

표 형태의 데이터에서 어떤 종류의 열(column) 정보를 만들어 내는 함수를 만든다고 가정해 보자.

    (임의의 예제이므로 오류가 발생하여 주석안에서 표현하였음)

    function getColumnInfo(name:string):any{
        return utils.buildColumnInfo(appState.dataSchema, name);
    }

utils.buildColumnInfo 호출은 any를 반환한다. 그래서 getcolumnInfo 함수의 반환에는 주석과 함께
명시적으로 :any 구문을 추가했다.

이후에 타입 정보를 추가하기 위해 ColumnInfo 타입을 정의하고 utils.buildColumnInfo가 any 대신
ColumnInfo 를 반환하도록 개선해도 getColumnInfo 함수의 반환문에 있는 any 타입이 모든 타입 정보를
날려 버리게 된다. getColumnInfo에 남아 있는 any까지 제거해야 문제가 해결된다.

서드파티 라이브러리로부터 비롯되는 any 타입은 몇 가지 형태로 등장할 수 있지만 가장 극단적인 예는
전체 모듈에 any 타입을 부여하는 것이다.
*/
declare module 'my-module_44';
/*
앞의 선언으로 이해 my-module에서 어떤 것이든 오류 없이 임포트할 수 있다. 임포트한 모든 심벌은 any
타입이고, 임포트한 값이 사용되는 곳마다 any 타입을 양산하게 된다.(/types/my-module_44.d.ts 참조)
*/
import {someMethod, someSymbol} from 'my-module_44'; //정상

const pt1 = {
    x: 1,
    y: 2
} //타입이 {x:number, y:number}
const pt2 = someMethod(pt1, someSymbol); //정상, pt2 타입이 any
/*
일반적인 모듈의 사용법과 동일하기 때문에, 타입 정보가 모두 제거됐다는 것을 간과할 수 있다. 또는
동료가 모든 타입 정보를 날려 버렸지만, 알아채지 못하는 경우일 수도 있다. 그렇기 때문에 가끔 해당
모듈을 점검해야 한다. 어느 순간 모듈에 대한 공식 타입 선언이 릴리스되었을지도 모른다. 또는 모듈을 
충분히 이해한 후에 직접 타입 선언을 작성해서 커뮤니티에 공개할 수도 있다.

서드파티 라이브러리로부터 비롯되는 any의 또 다른 형태는 타입에 버그가 있는 경우다. 예를 들어,
아이템29의 조언(값을 생성할 때는 엄격하게 타입을 적용)을 무시한 채로, 함수가 유니온 타입을 반환하도록
선언하고 실제로는 유니온 타입보다 훨씬 더 특정된 값을 반환하는 경우이다. 선언되 타입과 실제 반환된
타입이 맞지 않는다면 어쩔 수 없이 any 단언문을 사용해야 한다. 그러나 나중에 라이브러리가 업데이트되어
함수의 선언문이 제대로 수정된다면 any를 제거해야 한다. 또는 직접 라이브러리의 선언문을 수정하고 
커뮤니티에 공개할 수도 있다. 

any 타입이 사용되는 코드가 실제로는 더 이상 실행되지 않는 코드일 수 있다. 또는 어쩔 수 없이 any를
사용했던 부분이 개선되어 제대로 된 타입으로 바뀌었다면 any가 더 이상 필요 없을 수도 있다. 
타입 커버리지를 추적하면 이러한 부분들을 쉽게 발견할 수 있기 때문에 코드를 꾼준히 점검할 수 있게 해준다.
*/