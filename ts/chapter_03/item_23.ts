//p127
//아이템23. 한꺼번에 객체 생성하기

/*
 - 속성을 제각각 추가하지 말고 한꺼번에 객체로 만들어야 한다.
   안전한 타입으로 속성을 추가하려면 객체 전개({...a, ...b})를 사용하면 된다.
 - 객체에 조건부로 속성을 추가하는 방법을 익히도록
*/

/*
객체를 생성할 때는 속성을 하나씩 추가하기보다는
여러 속성을 포함해서 한꺼번에 생성해야 타입추론에 유리하다.

아래는 2차원 점을 표현하는 객체를 생성하는 방법이다.
*/
const pt_23 = {};
/*
pt_23.x = 3;
//    ~ : '{}' 형식에 'x' 속성이 없습니다.
pt_23.y = 4;
//    ~ : '{}' 형식에 'y' 속성이 없습니다.
*/

/*
타입스크립트에서는 각 할당문에 오류가 발생했다.
왜냐하면 첫 번째 줄의 pt_23의 타입은 {} 로 추론되기 때문이다.

이번엔 Point 인터페이스를 정의해 보겠다.
*/
interface Point_23 {
    x: number;
    y: number;
}
/*
const pt_23_1:Point_23 = {};
      ~~~~~~~ : '{}' 형식에 'Point_23' 형식의 x, y 속성이 없습니다.
pt_23_1.x = 3; //정상
pt_23_1.y = 4; //정상

애석하게도 다른 오류가 발생하였다.
이 문제들은 객체를 한번에 정의하면 해결할 수 있다.
*/
const pt_23_2 = {
    x: 3,
    y: 4
};

//하지만 객체를 반드시 제각각 나누어 만들어야 한다면, 타입 단언문(as)을 사용해 타입체커를 통과할 수 있다.
const pt_23_4 = {} as Point_23; //정상
pt_23_4.x = 3;
pt_23_4.y = 4;

//물론, 이 경우에도 선언할 때 객체를 한꺼번에 만드는게 더 낫다.
const pt_23_5: Point_23 = {
    x: 3,
    y: 4
} //정상

//작은 객체들을 조합해서 큰 객체를 만들어야 하는 경우에도 여러 단계를 거치는 것은 좋지 않다.
const pt_23_6 = {x:3, y:4};
const id_23 = {name: 'Pythagoras'};
const namePoint_23 = {};
Object.assign(namePoint_23, pt_23_6, id_23);
/*
namePoint_23.name;
//           ~~~~ : '{}' 형식에 'name' 속성이 없습니다.

다음과 같이 '객체 전개 연산자' ...를 사용하면 큰 객체를 한꺼번에 만들어 낼 수 있다.(...는 깊은복사)
*/
const namePoint_23_1 = {...pt_23_6, ...id_23};
namePoint_23_1.name; //정상
/*
객체 전개 연산자를 사용하면 타입 걱정 없이 필드 단위로 객체를 생성할 수도 있다. 이 때
모든 업데이트마다 새 변수를 사용하여 각각 새로운 타입을 덛도록 하는 것이 중요하다.
*/
const pt0_23 = {};
const pt1_23 = {...pt0_23, x:3};
const pt_23_7:Point_23 = {...pt1_23, y:5};
/*
이 방법은 간단한 객체를 만들기 위해 우회하기는 했지만, 객체에 속성을 추가하고 
타입스크립트가 새로운 타입을 추론할 수 있게 해 유용하다.

타입에 안전한 방식으로 조건부 속성을 추가하려면?
속성을 추가하지 않는 null 또는 {}으로 객체 전개를 사용해야 한다.
*/
declare let hasMiddle_23: boolean;
const firstLast_23 = {first:'Harry', last:'Truman'};
const president_23 = {...firstLast_23, ...(hasMiddle_23?{middle:'5'}:{})};
/*
편집기에서 president_23 심벌에 마우스를 올려 보면, 
타입이 선택적 속성을 가진 것으로 추론된다는 것을 확인할 수 있다.

const president_23: {
    middle?: string | undefined;
    first: string;
    last: string;
}

전개 연산자로 한꺼번에 여러 속성을 추가할 수도 있다.
*/
declare let hasDates_23:boolean;
const nameTitle_23 = {name:'Khufu', title:'Pharaoh'};
const pharaoh_23 = {
    ...nameTitle_23,
    ...(hasDates_23?{start:-2589, end:-2566}:{})
};
/*
편집기에서 pharaoh_23 심벌에 마우스를 올려보면, 이제는 타입이 유니온으로 추론된다. 

const pharaoh_23: {
    start: number;
    end: number;
    name: string;
    title: string;
} | {
    name: string;
    title: string;
}

--> 라고 책에서는 설명했지만 pharaoh_23의 타입은 실제 아래처럼 되었다.
    (start와 end의 타입이 undefined와 유니온되었음)

const pharaoh_23: {
    start?: number | undefined;
    end?: number | undefined;
    name: string;
    title: string;
}
*/
pharaoh_23.start; //책에서는 오류로 표현하지만, 정상!
/*
어쨌든, 책에서 위의 타입 오류로 나타날 경우 헬퍼함수를 사용하라고 하는데 참고하자
*/

//헬퍼함수
function addOptional_23<T extends object, U extends Object>(a: T, b: U|null): T & Partial<U> {
    return {...a, ...b};
}
const pharaoh_23_1 = addOptional_23(
    nameTitle_23,
    hasDates_23 ? {start:-2589, end: -2566} : null
);
pharaoh_23_1.start; //역시 정상
