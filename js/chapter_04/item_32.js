"use strict";
//p173
//아이템32. 유니온의 인터페이스보다는 인터페이스의 유니온을 사용하기
/*
type 속성은 '태그'로 사용되며 런타임에 어떤 타입의 Layer가 사용되는지 판단하는 데 쓰인다.
타입스크립트는 태그를 참고하여 Layer_32c의 타입의 범위를 좁힐 수도 있다.
*/
function drawLayer_32(layer) {
    if (layer.type === 'fill') {
        const { paint } = layer; //타입이 FillPaint_32a
        const { layout } = layer; //타입이 FillLayout_32a
    }
    else if (layer.type === 'line') {
        const { paint } = layer; //타입이 LinePaint_32a
        const { layout } = layer; //타입이 LineLayout_32a
    }
    else {
        const { paint } = layer; //타입이 PointPaint_32a
        const { layout } = layer; //타입이 PointLayout_32a
    }
}
/*
Person_32a를 사용하여 객체를 생성할 때 place만 있고 date가 없는 birth를 지정할 경우에는 요류가 발생한다.
*/
/*
const alanT_32: Person_32a = {
    name: 'Alan Turing'
    , birth: {
    //~~~~~
    //'date' 속성이 '{ place: string; }' 형식에 없지만
    //'{ place: string; date: Date; }' 형식에서 필수입니다.
        place: 'London'
    }
}
*/
const alanT_32a = {
    name: 'Alan Turing',
    birth: {
        date: new Date(1983, 3, 20), //1983.04.20
        place: 'London'
    }
};
/*
Person 객체를 매개변수로 받는 함수는 birth 하나만 체크하면 된다.
*/
function eulogize_32(p) {
    console.log(p.name);
    const { birth } = p;
    if (birth) {
        console.log(`was born on ${birth.date} in ${birth.place}?`);
    }
}
/*
이제 중첩된 객체에도 동일한 효과를 볼 수 있다.
*/
function eulogize_32a(p) {
    if ('placeOfBirth' in p) {
        p; //타입이 PersonWithBirth_32
        const { dateOfBirth } = p;
    }
}
/*
앞의 두 경우 모두 타입 정의를 통해 속성 간의 관계를 더 명확하게 만들 수 있다.
*/ 
