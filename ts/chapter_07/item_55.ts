//p271
//아이템55. DOM계층 구조 이해하기

/**
 * 자바스크립트를 사용할 때는 신경 쓰지 않았겠지만, DOM에는 타입 계층 구조가 있다. DOM 타입은 
   타입스크립트에서 중요한 정보이며, 브라우저 관련 프로젝트에서 타입스크립트를 사용할 때 유용하다.
 * Node, Element, HTMLElement, EventTarget 간의 차이점, 그리고 Event와 Mouse Event의 차이점을 알아야 한다.
 * DOM 엘리먼트와 이벤트에는 충분히 구체적인 타입 정보를 사용하거나, 타입스크립트가 추론할 수 있도록
   문맥 정보를 활용해야 한다.
 */

/*
이 책의 내용은 대부분 타입스크립트의 실행 환경(웹브라우저, 서버, 모바일)과 무관하지만, 여기서 다룰 내용은
브라우저와 관련되어 있다. 브라우저에서 동작하는 프로젝트를 다룰 게 아니라면 이번 아이템은 건너뛰어도 된다.

DOM 계층은 웹브라우저에서 자바스크립트를 실행할 때 어디에서나 존재한다. 엘리먼트를 얻기 위해
document.getElementById를 사용할 때나 엘리먼트를 생성하기 위해 document.createElement를 사용할 때, 
두 개의 차이가 무엇인지 모르더라도 결과가 어떠한 엘리먼트라는 것은 분명하다. 그리고 많은 부분에서
엘리먼트의 DOM과 관련되는 메서드를 사용하고 엘리먼트의 속성을 사용하게 된다.

타입스크립트에서는 DOM 엘리먼트의 계층구조를 파악하기 용이하다. Element와 EventTarget에 달려 있는 Node의
구체적인 타입을 안다면 타입 오류를 디버깅할 수 있고, 언제 타입 단언을 상ㅛㅇ해야 할지 알 수 있다. 그리고
대다수의 브라우저 API가 DOM을 기반으로 하기 때문에, 리액트나 d3 같은 프레임워크도 DOM이 관련되어 있다.

<div>의 경계를 넘어서 마우스를 움직이는 경우를 추적하고 싶다고 가정해 보겠다.다음 예제는 언뜻 보기에 문제가
없는 자바스크립트 코드이다. 


function handleDrag_55(eDown:Event){
    const targetEl = eDown.currentTarget;
    targetEl.classList.add('dragging');
    const dragStart = [eDown.clientX, eDown.clientY];
    const handleUp = (eUp:Event) => {
        targetEl.classList.remove('dragging');
        targetEl?.removeEventListener('mouseup',handleUp);
        const dragEnd = [eUp.clientX, eUp.clientY];
        console.log('dx, dy = ', [0,1].map(i=>dragEnd[i] - dragStart[i]));
    }
    targetEl.addEventListener('mouseUp', handleUp);
}


하지만 수많은 타입스크립트 오류가 표시된다.


function handleDrag_55(eDown:Event){
    const targetEl = eDown.currentTarget;
    targetEl.classList.add('dragging');
    ~~~~~~~~ ~~~~~~~~~
    const dragStart = [eDown.clientX, eDown.clientY];
                             ~~~~~~~        ~~~~~~~
    const handleUp = (eUp:Event) => {
        targetEl.classList.remove('dragging');
        ~~~~~~~~ ~~~~~~~~~
        targetEl?.removeEventListener('mouseup',handleUp);
        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
        const dragEnd = [eUp.clientX, eUp.clientY];
                             ~~~~~~~      ~~~~~~~
        console.log('dx, dy = ', [0,1].map(i=>dragEnd[i] - dragStart[i]));
    }
    targetEl.addEventListener('mouseUp', handleUp);
    ~~~~~~~~
}
const div_55 = document.getElementById('surface');
div_55?.addEventListener('mousedown', handleDrag_55);


먼저 EventTarget 관련된 오류를 살펴보겠다.

EventTarget 오류를 이해하려면 DOM 계층 구조를 자세히 살펴봐야 한다. 다음 HTML 코드를 보겠다.


<p id="quote">and <i>yet</i> it move</p>


브라우저에서자바스크립트 콘솔을 열고 p 엘리먼트의 참조를 얻어 보면, HTMLParagraphElement 타입이라는 것을
알 수 있다.
*/


const p = document.getElementsByTagName('p')[0];
p instanceof HTMLParagraphElement
//참 (true)


/*
HTMLParagraphElement는 HTMLElement의 서브타입이고, HTMLElement는 Element의 서브타입이다. 또한 Element는
Node의 서브타입이고, Node는 EventTarget의 서브타입이다.

┌───────────────────────────────────────────────────────┐
│          EventTarget : window, XMLHttpRequest         │
│  ┌─────────────────────────────────────────────────┐  │
│  │          Node : docuemnt, Test, Comment         │  │
│  │  ┌───────────────────────────────────────────┐  │  │
│  │  │     Element : HTMLElement, SVGElement     │  │  │
│  │  │  ┌─────────────────────────────────────┐  │  │  │
│  │  │  │        HTMLElement : <i>,<b>        │  │  │  │
│  │  │  │ ┌─────────────────────────────────┐ │  │  │  │
│  │  │  │ │ HTMLParagraphElement : <button> │ │  │  │  │
│  │  │  │ └─────────────────────────────────┘ │  │  │  │
│  │  │  └─────────────────────────────────────┘  │  │  │
│  │  └───────────────────────────────────────────┘  │  │
│  └─────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────┘

다음은 계층구조에 따른 타입의 몇 가지 예시이다.

--------------------------------------------------
타입                 예시
--------------------------------------------------
EventTarget          window, XMLHttpRequest
Node                 document, Text, Comment
Element              HTMLElement, SVGElement 포함
HTMLElement          <i>,<b>
HTMLButtonElement    <button>
--------------------------------------------------
            표 7-1 DOM 계층의 타입들

계층 구조별로 타입을 좀 더 자세히 알아보겠다.

첫 번째, EventTarget은 DOM 타입 중 가장 추상화된 타입이다. 이벤트 리스터를 추가하거나 제거하고,
이벤트를 보내는 것밖에 할 수 없다. 오류가 발생한 부분을 다시 살펴보자


function handleDrag_55(eDown:Event){
    const targetEl = eDown.currentTarget;
    targetEl.classList.add('dragging');
    ~~~~~~~~ 'targetEl'은(는) 'null'일 수 있습니다.
             ~~~~~~~~~ 'EventTarget' 형식에 'classList' 속성이 없습니다.
    
    //...
}


Event의 currentTarget 속성의 타입은 EventTarget | null 이다. 그렇기 때문에 null 가능성이 오류로
표시되었고, 또한 EventTarget 타입에 classList 속성이 없기 때문에 오류가 되었다. 한편, 
eDown.currentTarget은 실제로 HTMLElement 타입이지만, 타입 관점에서는 window나 XMLHttpRequest가
될 수도 있다는 것을 주의하기 바란다.

두 번째, Node 타입을 알아보겠다. Element가 아닌 Node인 경우를 몇 가지 예로 들어 보면 텍스트 조각과
주석이 있다. 예를 들어, 다음 HTML 코드를 보겠다.


<p>
    And <i>yet</i> it moves
    <!-- quote from Galileo -->
</p>


가장 바깥쪽의 엘리먼트는 HTMLParagraphElement 이다. 그리고 children과 childNodes 속성을 가지고 있다.


    > p.children
    HTMLCollection [i]
    > p.childNodes
    NodeList(5) [text, i, text, comment, text]


children은 자식 엘리먼트(<i>yet</i>)를 포함하는 배열과 유사한 구조인 HTMLCollection이다. 반면
childNodes는 배열과 유사한 Node의 컬렉션인 NodeList 이다. childNodes는 엘리먼트(<i>yet</i>)뿐만 아니라
텍스트 조각("And", "it moves")과 주석("quote from Galileo")까지도 포함하고 있다.

세 번째, Element와 HTMLxxxElement를 알아보겠다. HTMLxxxElement 형태의 특정 엘리먼트들은 자신만의
고유한 속성을 가지고 있다. 예를 들어, HTMLImageElement에는 src 속성이 있고, HTMLInputElement에는
value 속성이 있다. 이런 속성에 접근하려면, 타입 정보 역시 실제 엘리먼트 타입이어야 하므로 상당히
구체적으로 타입을 지정해야 한다.

보통은 HTML 태그 값에 해당하는 'button' 같은 리터럴 값을 사용하여 DOM에 대한 정확한 타입을 얻을 수 있다.
예를 들자면 다음과 같다.


document.getElementByTagName('p')[0];   //HTMLParagraphElement
document.createElement('button');       //HTMLButtonElement
document.querySelector('div');          //HTMLDivElement


그러나 항상 정확한 타입을 얻을 수 있는 것은 아니다. 특히 document.getElementById에서 문제가 발생하게 된다.


document.getElemntById('my-div');       //HTMLElement


일반적으로 타입 단언문은 지양해야 하지만(아이템9), DOM 관련해서는 타입스크립트보다 우리가 더 정확히
알고 있는 경우이므로 단언문을 사용해도 좋다. #my-div가 div 태그라는 것을 알고 있으므로 문제가 되지 않는다.


document.getElementById('my-div') as HTMLDivElement;


strictNullChecks가 설정된 상태라면, document.getElementById가 null인 경우를 체크해야 한다. 실제 코드에서
document.getElementById가 null일 가능성이 있다면 if 분기문을 추가해야 한다.


const div = document.getElementById('my-div')!;


이 아이템의 두 번째 예제로 다시 돌아가 봅시다. ElementTarget 이후에는 다음 오류가 발생했다. 다음 코드에서
clientX와 clientY에 발생한 오류의 원인을 따져 보겠다.


function handleDrag_55(eDown:Event){ 
    // ...
    const dragStart = [eDown.clientX, eDown.clientY];
                             ~~~~~~~ 'Event' 형식에 'clientX' 속성이 없습니다.
                                            ~~~~~~~ 'Event' 형식에 'clientY' 속성이 없습니다.
    // ...
}


표 7-1에서 살펴봤던 EventTarget 타입의 계층 구조뿐 아니라, Event 타입에도 별도의 계층 구조가 있다.
Mozilla 문서에는 52개 이상의 Event 종류가 나열되어 있다.

Event는 가장 추상화된 이벤트이다. 더 구체적인 타입들은 다음과 같다.

 - UIEvent: 모든 종류의 사용자 인터페이스 이벤트
 - MouseEvent: 클릭처럼 마우스로부터 발생되는 이벤트
 - TouchEvent: 모바일 기기의 터치 이벤트
 - WheelEvent: 스크롤 휠을 돌려서 발생하는 이벤트
 - KeyboardEvent: 키 누름 이벤트

clientX와 clientY에서 발생한 오류의 원인은, handleDrag 함수의 매개변수는 Event로 선언된 반면
clientX와 clientY는 보다 구체적인 MouseEvent 타입에 있기 때문이다.

그렇다면 오류를 어떻게 교칠 수 있을까? DOM에 대한 타입 추론은 문맥정보를 폭넓게 활용한다.(아이템26).
'mousedown' 이벤트 핸들러를 인라인 함수로 만들면 타입스크립트는 더 많은 문맥 정보를 사용하게 되고, 
대부분의 오류를 제거할 수 있다. 또한 매개변수 타입을 Event 대신 MouseEvent로 선언할 수 있다. 
다음 예제는 방금 언급한 인라인 함수와 이벤트 타입 변경을 적용해서 오류를 제거한 코드이다.
*/

function addDragHandler_55(el:HTMLElement){
    el.addEventListener('mousedown', eDown=>{
        const dragStart = [eDown.clientX, eDown.clientY];
        const handleUp = (eUp:MouseEvent)=>{
            el.classList.remove('dragging');
            el.removeEventListener('mouseup', handleUp);
            const dragEnd = [eUp.clientX, eUp.clientY];
            console.log('dx, dy = ', [0,1].map(i => dragEnd[i] - dragStart[i]));
        }
        el.addEventListener('mouseup', handleUp);
    })
}
const div = document.getElementById('surface');
if(div){
    addDragHandler_55(div);
}

/*
코드 마지막의 if 구분은 #surface 엘리먼트가 없는 경우를 체크한다. 만약 해당 엘리먼트가 반드시
존재한다는 것을 알고 있다면, if 구문 대신 단언문을 사용할 수도 있다.(addDragHandler_55(div!))
*/

addDragHandler_55(div!)