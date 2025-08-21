//p53
//아이템 9. 타입 단언보다는 타입 선언을 사용하기

interface Person09 { name:string };

const alice:Person09 = { name:"Alice" }; //타입선언(:Person09)
const bob = { name:"Bob" } as Person09; //타입단언(as Person09)

//const alice1:Person09 = {}; //에러발생 > 타입선언 때문(권장)
const bob1 = {} as Person09; //에러발생안함 > 타입단언 때문


const alice2: Person09 = {
    name:"Alice2"
//    , occupation: 'TypeScript developer' //에러발생 > 타입선언 때문(권장)
}
const bob2 = {
    name:"Bob2"
    , occupation: "JavaScript developer" //에러발생안함 > 타입단언 때문
} as Person09

//화살표함수와 타입단언/선언
//배열을 Person09[] 타입으로 만들기 위한 방법 => 타입단언 보단, 타입선언으로 권장
const people1 = ['alice', 'bob', 'jan'].map(name=>({name})); //people1 Person09[] 타입이 아님
const people2 = ['alice', 'bob', 'jan'].map(name=>({name} as Person09)); //people2 Person09[] 타입임
const people3 = ['alice', 'bob', 'jan'].map(name=>{ //타입선언을 이용한 방법
    const person:Person09 = {name};
    return person;
});
const people4 = ['alice', 'bob', 'jan'].map((name):Person09=>({name})); //타입선언을 더 간결하게 표현 - () 표현 주의

//타입 단언이 꼭 필요한 경우
//DOM 의 타입을 의도데로 변경하고자 할 경우 타입단언을 쓸 수 밖에 없다.
document.querySelector("#myButton")?.addEventListener('click', e => { //document는 node 실행시 에러
    e.currentTarget; //타입은 EventTarget
    const button = e.currentTarget as HTMLButtonElement;
    button; //타입은 HTMLButtonElement
});

//(!)문법을 사용하여 null이 아님을 단언하는 경우
//접두사(!)는 boolean의 부정문이지만, 접미사(!)는 그 값이 null이 아니라는 것을 단언하는 것임.
//접미사(!)는 타입단언과 같으므로 컴파일시 생략되어지므로 확신할 때문 사용해야함.
const elNull = document.getElementById("foo"); //const elNull: HTMLElement | null
const elNull2 = document.getElementById("foo")!; //const elNull2: HTMLElement >> !는 null이 아님을 단언

//unknown 타입
//새로 생성한 Interface는 예약된 HTMLElement와 서로 변환할 수 없음.
const body = document.body;
//const el = body as Person09;
//           ~~~~~~~~~~~~~~~~
//'HTMLElement' 형식을 'Person09' 형식으로 변환한 작업은 실수일 수 있습니다. 
//두 형식이 서로 충분히 겹치지 않기 때문입니다. 의도적으로 변환한 경우에는 먼저 'unknown'으로 식을 변환합니다.
const el_09 = body as unknown as Person09; //정상