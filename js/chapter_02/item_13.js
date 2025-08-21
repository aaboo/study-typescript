"use strict";
//p69
//아이템 13. 타입과 인터페이스의 차이점 알기
//둘 다, 항목 체크가 엄격하다.
const wyoming13_1 = {
    name: 'Wyoming',
    capital: 'Cheyenne'
    //  , population: 500000
    //    ~~~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있으며 'TState_13' 형식에 'population'이(가) 없습니다.ts(2353)
};
const wyoming13_2 = {
    name: 'Wyoming',
    capital: 'Cheyenne'
    //  , population: 500000 
    //    ~~~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있으며 'IState_13' 형식에 'population'이(가) 없습니다.ts(2353)
};
const toStrT = x => '' + x; //정상
const toStrI = x => '' + x; //정상
//class를 구현(implements)할 때는, 타입(TState_13)과 인터페이스(IState_13)을 둘 다 사용할 수 있다.
class StateT_13 {
    constructor() {
        this.name = '';
        this.capital = '';
    }
}
class StateI_13 {
    constructor() {
        this.name = '';
        this.capital = '';
    }
}
const t = [10, 20]; //정상
const wyoming_1 = {
    name: 'Whoming',
    capital: 'Cheyenne',
    population: 500000
}; //정상
//이 예제처럼 속성을 확장하는 것을 '선업 병합(declaration merging)'이라고 한다.
//선업 병합을 본 적이 없다면 매우 생소하게 느낄 것이다.
//이처럼 선언 병합이 필요한 경우에는 타입 대신 인터페이스를 사용해야 한다.
//타입은 기존 타입에 추가적이 보강이 없는 경우에만 사용해야 한다.
//결론
//타입과 인터페이스 중 어떤 것을 사용하느냐는
//프로젝트에서 일관되게 사용하고 있는 것을 선택하면 된다.
//중요한 것은 둘은 혼재해서 사용하는 것은 문제가 있다.
//API와 같은 확장성이 필요한 프로젝트는 확장 보강이 가능한 인터페이스를 사용하고
//내부 프로젝트의 경우는 타입이 좋겠다.
