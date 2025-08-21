//p243
//아이템49. 콜백에서 this에 대한 타입 제공하기

/**
 * this 바인딩이 동작하는 원리를 이해해야 한다.
 * 콜백 함수에서 this를 사용해야 한다면, 타입 정보를 명시해야 한다.
 */

/*
자바스크립트에서 this 키워드는 매우 혼란스러운 기능이다. let이나 const로 선언된 변수가
렉시컬 스코프(lexical scope)인 반면, this는 다이나믹 스코프(dynamic scope) 이다. 
다이나믹 스코프의 값은 '정의된' 방식이 아니라 '호출된' 방식에 따라 달라진다.

this는 전형적으로 객체의 현재 인스턴스를 참조하는 클래스에서 가장 많이 쓰인다.
*/

class C_49 {
    vals = [1,2,3];
    logSquares(){
        for(const val of this.vals){
            console.log(val * val);
        }
    }
}
const c_49 = new C_49();
c_49.logSquares();
/*
코드를 실행하면 다음처럼 출력된다.

1
4
9

이제 logSquares를 외부 변수에 넣고 호출하면 어떻게 되는지 보겠다.
*/
const c_49a = new C_49();
const method_49a = c_49a.logSquares;
method_49a();
/*
위의 코드를 실행하면 런타임에 오류가 발생한다. (브라우저 about:blank 개발자모드 console에서 실행한 결과)

    VM10:4 Uncaught TypeError: Cannot read properties of undefined (reading 'vals')

c_49a.logSquares()가 실제로는 두 가지 작업을 수행하기 때문에 문제가 발생한다.
C_49.prototype.logSquares를 호출하고, 또한 this의 값을 c_49로 바인딩한다. 앞의 코드에서는 logSquares의
참조 변수를 사용함으로써 method_49a 로 분리했고, 이 때문에 this의 값이 undefined가 되었다.

자바스크립트에는 this 바인딩을 온전히 제어할 수 있는 방법이 있다. call을 사용하면 명시적으로 this를
바인딩하여 문제를 해결할 수 있다.
*/
const c_49b = new C_49();
const method_49b = c_49b.logSquares;
method_49b.call(c_49b); //정상
/*
this가 반드시 C_49의 인스턴스에 바인딩되어야 하는 것은 아니며, 어떤 것이든 바인딩할 수 있다. 그러므로
라이브러리들은 API의 일부에서 this의 값을 사용할 수 있게 한다. 심지어 DOM에서도 this를 바인딩할 수 있다.
이벤트 핸들러를 예로 들어 보자.
*/
document.querySelector('input')!.addEventListener('change', function(e){
    console.log(this); //이벤트가 발생한 input 엘리먼트를 출력한다. this: HTMLInputElement
});
/*
this 바인딩은 종종 콜백 함수에서 쓰인다. 
예를 들어, 클래스 내에 onClick 핸들러를 정의한다면 다음처럼 쓸 수 있다.
*/

//function makeButton_49(obj:any){
function makeButton_49(obj:{text:string, evt:()=>void}){
    obj.text;
    obj.evt.call(obj.evt);
}

class ResetButton_49 {
    text = "abcd";
    render(){
        return makeButton_49({text:'Reset', evt:this.onClick});        
    }
    onClick(){
        alert(`Reset ${this.text}`);
    }
}
/*
위의 코드를 자바스크립트로 아래처럼 변환된 코드를 브라우저 콘솔에서 실행하면 오류가 난다.

    function makeButton_49(obj){
        obj.text;
        obj.evt.call(obj.evt);
    }

    class ResetButton_49 {
        text = "abcd";
        render(){
            return makeButton_49({text:'Reset', evt:this.onClick});        
        }
        onClick(){
            alert(`Reset ${this.text}`);
        }
    }

    const d_49 = new ResetButton_49();
    d_49.render();

onClick() this 바인딩 문제로 인해 아래와 같이 undefined로 나타난다.

    Reset undefined

이것을 개선 한 것이 아래의 방법이다. 생성자에서 메서드에 this를 바인딩 시켜 가능했다.
*/
class ResetButton_49a {
    text = "abcd";
    constructor(){
        this.onClick = this.onClick.bind(this); //bind 했다.
    }
    render(){
        return makeButton_49({text:'Reset', evt:this.onClick});
    }
    onClick(){
        alert(`Reset ${this.text}`);
    }
}
const resetButton_49a = new ResetButton_49a();
resetButton_49a.render(); //결과 Reset abcd
/*
onClick(){ ... }은 ResetButton_49a.prototype의 속성을 정의한다. 그러므로 ResetButton_49a의 모든
인스턴스에서 공유된다. 그러나 생성자에서 this.onClick = ...으로 바인딩하면, onClick 속성에
this가 바인딩되어 해당 인스턴스에 생성된다. 속성 탐색 순서(looup sequence)에서 onClick 인스턴스 속성은
onClick 프로토타입(prototype) 속성보다 앞에 놓이므로, render() 메서드의 this.onClick은 바인딩된 함수를
참조하게 된다.

조금 더 간단한 방법으로 바인딩을 해결할 수도 있다.
*/
class ResetButton_49b {
    text = "abcd";
    render(){
        return makeButton_49({text:'Reset', evt:this.onClick});
    }
    onClick = ()=>{
        alert(`Reset ${this.text}`);
    }
}
const resetButton_49b = new ResetButton_49b();
resetButton_49b.render(); //결과: Reset abcd
/*
onClick을 화살표 함수로 바꿨다. 화살표 함수로 바꾸면, ResetBuitton_49b가 생성될 때마다 제대로 바인딩 된
this를 가지는 새 함수를 생성하게 된다. 이해를 돕기 위해 자바스크립트가 실제로 생성한 코드를 살펴보겠다.
*/
class ResetButton_49c{
    text = "abcd"
    constructor(){
        var _this = this;
        this.onClick = function(){
            alert("Reset "+_this.text);
        }
    }
    onClick = ()=>{};
    render(){
        return makeButton_49({text:'Reset', evt:this.onClick})
    }
}
const resetButton_49c = new ResetButton_49c();
resetButton_49c.render(); //결과: Reset abcd
/*
this 바인딩은 자바스크립트의 동작이기 때문에, 타입스크립트 역시 this 바인딩을 그대로 모델링하게 된다.
만약 작성 중인 라이브러리에 this를 사용하는 콜백 함수가 있다면, this 바인딩 문제를 고려해야 한다.

이 문제는 콜백 함수의 매개변수에 this를 추가하고, 콜백 함수를 call로 호출해서 해결할 수 있다.
*/
function addKeyListener_49a(el:HTMLInputElement, fn:(this:HTMLInputElement, e:KeyboardEvent)=>void) {
    el.addEventListener('keydown', e=>{
        fn.call(el, e);
    })
}
/*
콜백 함수(fn)를 call을 사용하지 않고 직접 사용할 경우 오류가 발생한다.
*/
function addKeyListener_49b(el:HTMLElement, fn:(this:HTMLElement, e:KeyboardEvent)=>void){
    el.addEventListener('keydown', e=>{
        /*
        fn(el, e);
               ~
               1개의 인수가 필요한데 2개를 가져왔습니다.
        */
    })
}
function addKeyListener_49c(el:HTMLElement, fn:(this:HTMLElement, e:KeyboardEvent)=>void){
    el.addEventListener('keydown', e=>{
        /*
        fn(e);
        ~~~~~
        'void' 형식의 'this' 컨텍스트를 메서드의 'HTMLElement' 형식 'this'에 할당할 수 없습니다.ts(2684)
        */
    })
}
/*
라이브러리 콜백을 일반함수 function(e){} 안에서 this를 참조하면 타입 안정성이 정상작동하지만
*/
declare let el_49:HTMLInputElement;
addKeyListener_49a(el_49, function(e){
    this.innerHTML; //정상, this: HTMLInputElement
});
/*
라이브러리 콜백을 화살표함수 (e)=>{} 로 작성하고 this를 참조하려고 하면 타입스크립트가 문제가 발생한다.
*/
class Foo_49{
    registerHandler(el:HTMLInputElement){

        //function 함수는 정상
        addKeyListener_49a(el, function(e){
            this.innerHTML; //정상
        })

        //화살표 함수는 에러를 잡아냄
        addKeyListener_49c(el, (e)=>{
            /*
            this.innerHTML;
                 ~~~~~~~~~
                 'Foo_49' 형식에 'innerHTML' 속성이 없습니다.
            */
        })
    }
}
/*
this의 사용법을 반드시 기억해야 한다. 콜백 함수에서 this 값을 참조해야 한다면 this는 API의 일부가
되는 것이기 때문에 반드시 타입 선언에 포함해야 한다.
*/