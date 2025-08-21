//p261
//제 7장. 코드를 작성하고 실행하기
/*
7장에서는 타입과 관계는 없지만 코드를 작성하고 실행하면서 실제로 겪을 수 있는 문제들을 다루겠다.
*/

//아이템53. 타입스크립트 기능보다는 ECMAScript 기능을 사용하기
/**
 * 일반적으로 타입스크립트 코드에서 모든 타입 정보를 제거하면 자바스크립트가 되지만, 열거형,
   매개변수 속성, 트리플 슬래시 임포트, 데코레이터는 타입 벙보를 제거한다고 자바스크립트가 되지 않는다.
 * 타입스크립트의 역할을 명확하게 하려면, 열거형, 매개변수 속성, 트리플 슬래시 임포트, 데코레이터는
   사용하지 않는 것이 좋다. 
 */

/*
타입스크립트가 2010년경 만들어지고, 자바스크립트는 구조개선을 위한 ECMAScript 버전이 점차 업데이트
하면서, 타입스크립트는 자바스크립트의 신규기능에 대한 호환성을 맞추기 위해 함께 업데이트 되어야 했다.
그렇기에 타입스크립트 진영에서는 자바스크립트의 업데이트되는 신규 기능을 그대로 채택하고 초기 타입스크립트
버전을 포기하는 노선을 취했다고 한다. 타입스크립트의 초기 버전의 형태를 버린 것이다.

호환성 문제를 일으킬 수 있는 부분을 살펴보고 해결책을 제시하겠다.

열거형(enum) 사용을 지양하기
*/
enum Flavor_53 {
    VANILLA = 0,
    CHOCOLATE = 1,
    STRAWBERRY = 2
}
let flavor_53 = Flavor_53.CHOCOLATE; //타입이 Flavor
Flavor_53        // Flavor_53. >> 자동완성 추천: VANILA, CHOCOLATE, STRAWBERRY
Flavor_53[0];    //값이 "VANILA"

/*
  - 숫자 열거형에 Flavor에 0,1,2 외에 다른 숫자가 할당되면 매우 위험하다.
  - 상수 열거형은 보통의 열거형과 달리 런타임에 완전히 제거된다. 앞의 예제를 const enum Flavor로
    바꾸면, 컴파일러는 Flavor.CHOCOLATE의 표현식을 js파일에서 1 으로 바꿔 버린다. 
  - ./tsconfig.json 에서 preserveConstEnums 플래그를 설NG정한 상태의 상수 열거형은 보통의 열거형 처럼
    런타임 코드에 상수 열거형 정보를 유지한다.
  - 문자열 열거형은 런타임의 타입 안전성과 투명성을 제공한다. 그러나 타입스크립트의 다른 타입과 달리
    구조적 타이핑이 아닌 명목적 타이핑을 사용한다.
*/

//const enum Flavor
const enum Flavor_53a {
    VANILLA = 0,
    CHOCOLATE = 1,
    STRAWBERRY = 2
}
Flavor_53a.VANILLA; //컴파일된 item_53.js 파일에서는 "1" 로만 표기됨. 심각한 문제가 될 수 있다!!

/*
타입스크립트의 일반적인 타입들이 할당 가능성을 체크하기 위해서 구조적 타이핑(아이템4)을 사용하는 반면,
문자열 열거형은 명목적 타이핑(nominally typing)을 사용한다.
(옮긴이) 명목적 타이핑: 구조적 타이핑은 구조가 같으면 할당이 허용되는 반면,
                    명목적 타이핑은 타입의 이름이 같아야 할당이 허용된다.
*/
  enum Flavor_53b {
      VANILLA = 'vanilla',
      CHOCOLATE = 'chocolate',
      STRAWBERRY = 'strawberry'
  }
  let flavor_53b = Flavor_53b.CHOCOLATE; //타입이 Flavor_53b
  /*
  flavor_53b = 'strawberry';
  ~~~~~~
  '"strawberry"' 형식은 'Flavor_53b' 형식에 할당할 수 없습니다.
  */

/*
명목적 타이핑은 라이브러리를 공개할 때 필요하다. Flavor_53b를 매개변수로 받는 함수를 가정해 보자
*/
function scoop_53(flavor:Flavor_53c){ /* ... */ }
/*
Flavor_52b는 런타임 시점에는 문자열이기 때문에, 자바스크립트에서 다음처럼 호출할 수 있다.

  scoop_53('vanilla'); //컴파일된 item_53.js 파일에서는 정상

그러나 타입스크립트에서는 열거형을 임포트하고 문자열 대신 사용해야 한다.

  scoop_53('vanilla');
           ~~~~~~~~~
           '"vanilla"' 형식의 인수는 'Flavor_53b' 형식의 매개 변수에 할당될 수 없습니다.
*/
import {Flavor_53c} from 'ice-cream_53'; //types/ice_cream_53.d.ts 참조
scoop_53(Flavor_53c.VANILLA); //정상
/*
이처럼 자바스크립트와 타입스크립트에서 동작이 다르기 때문에 문자열 열거형은 사용하지 않는 것이 좋다. 
열거형 대신 리터럴 타입의 유니온을 사용하면 된다.
*/
type Flavor_53d = 'vanilla' | 'chocolate' | 'strawberry';

let flavor_53d:Flavor_53d = 'chocolate'; //정상
/*
  flavor_53d = 'mint Chip'; 
  ~~~~~~~~~~
  '"mint Chip"' 형식은 'Flavor_53d' 형식에 할당할 수 없습니다.
*/

/*
리터럴 타입의 유니온은 열거형만큼 안전하며 자바스크립트와 호환되는 장점이 있다. 그리고 편집기에서
열거형처럼 자동완선 기능을 사용할 수 있다.

  function scoop_53d(flavor: Flavor_53d){
    if(flavor === ') // 자동완성이 vanilla, chocolate, strawberry 를 추천해 준다.
  }

자세한 내용은 아이템33에서 다루었다.
*/

/*
매개변수 속성

일반적으로 클래스를 초기화할 때 속성을 할당하기 위해 생성자의 매개변수를 사용한다.
*/
class Person_53 {
  name:string;
  sex:"F"|"M";
  tall:number;
  constructor(name:string, sex:"F"|"M", tall:number){
    this.name = name;
    this.sex = sex;
    this.tall = tall;
  }
}
/*
타입스크립트는 더 간결한 문법을 제공한다.
*/
class Person_53a {
  constructor(
    public name:string,
    public sex:"F"|"M",
    public tall:number
  ) {}
}
/*
예제의 public name, sex, tall은 '매개변수 속성'이라고 불리며, 멤버 변수로 name을 선언한 이전 예제와
동일하게 동작한다. 그러나 매개변수 송성과 관련된 몇 가지 문제점이 존재한다.

  * 일반적으로 타입스크립트 컴파일은 타입 제거가 이루어지므로 코드가 줄어들지만, 매개변수 속성은 코드가
    늘어나는 문법이다.
  * 매개변수 속성이 런타임에는 실제로 사용되지만, 타입스크립트 관점에서는 사용되지 않는 것처럼 보인다.
  * 매개변수 속성과 일반 속성을 섞어서 사용하면 클래스의 설계가 혼란스러워진다.
  
문제점들에 대한 예를 들어 보겠다.
*/
class Person_53b{
  first:string;
  last:string;
  constructor(public name:string){
    [this.first, this.last] = name.split(' ');
  }
}
/*
Person_53b 클래스에는 세 가지 속성(first, last, name)이 있지만, first와 last만 속성에 나열되어 있고
name은 매개변수 속성에 있어서 일관성이 없다. 

클래스에 매개변수 속성만 존재한다면 클래스 대신 인터페이스로 만들고 객체 리터럴을 사용하는 것이 좋다.
구조적 타이핑 특성 때문에 다음 예제처럼 할당할 수 있다는 것을 주의해야 한다(아이템4).
*/
class Person_53c{
  constructor(public name:string){}
}
const p_53c:Person_53c = {name: 'Jed Bartlet'}; //정상
/*
매개변수 성성을 사용하는 것이 좋은징0ㅔ 대해서는 찬반 논란이 있다. 저자는 매개변수 속성을 선호하지 않지만,
어떤 이들은 코드양이 줄어 들어서 좋아하기도 한다. 매개변수 속성은 타입스크립트의 다른 패턴들과 이질적이고,
초급자에게 생소한 문법이라는 것을 기억해야 한다. 또한 매개변수 속성과 일반 속성을 같이 사용하면 설계가
혼란스러워지기 때문에 한 가지만 사용하는 것이 좋다.
*/

/*
네임스페이스와 트리플 슬래시 임포트

타입스크립트는 자체적으로 모듈 시스템을 구축했고, module 키워드와 '트리플 슬래시' 임포트를 사용했다. 
ESMAScript 2015가 공식적으로 모듈 시스템을 도입한 이후, 타입스크립트는 충돌을 파히가 위해 module과 같은
기능을 하는 namespace 키워드를 추가했다.

아이템58을 참고하라고 한다.
*/
namespace foo_53 {
  function bar(){}
}
/*
/// <reference path="other.ts"/>
foo_53.bar();
*/

/*
데코레이터

데코레이터는 클래스, 메서드, 속성에 애너테이션(annotation)을 붙이거나 기능을 추가하는 데 사용할 수 있다.
예를 들어, 클래스의 메서드가 호출될 ㄸㅐ마다 로그를 남기려면 logged 애너테이션을 정의할 수 있다.

@logged_53 //tsconfig.json experimentalDecorators 설정을 해야 사용할 수 있음.
(하지만 브라우저에서 실행할 수 없었음)
*/
class Greeter_53 {
  greeting:string;
  constructor(message:string){
    this.greeting = message;
  }
  @logged_53 //tsconfig.json experimentalDecorators 설정을 해야 사용할 수 있음
  greet(){
    return "Hello, "+ this.greeting;
  }
}

function logged_53(target:any, name:string, descriptor:PropertyDescriptor){
  const fn = target[name];
  descriptor.value = function(){
    console.log(`Calling ${name}`);
    return fn.apply(this, arguments);
  }
}

console.log(new Greeter_53('Dave').greet());
/*
출력
Calling greet
Hello, Dave

책과는 다르게 실제 브라우저에서는 안되고, node에서는 실행이 되었다.
*/

/*
앵귤러를 사용하거나 애너테이션이 필요한 프레임원크를 사용하고 있는 게 아니라면, 데코레이터가 표준이
됙ㅣ 전에는 타입스크립트에서 데코레이터를 사용하지 않는게 좋겠다.
*/