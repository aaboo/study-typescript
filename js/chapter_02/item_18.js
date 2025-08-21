"use strict";
//p101
//아이템 18. 매핑된 타입을 사용하여 값을 동기화하기
//디스플레이의 속성이 변경되면 차트가 다시 그려져야 한다.
//하지만 이벤트 핸들러(onClick)는 다시 생성된 필요가 없으므로(리액트의 useCallback hook과 같이)
//속성 변경에 따른 최적화 작업이 필요하다.
//다음은, ScatterProps의 변경 발생시 이러한 점을 고려한 방법을 코딩한 것으로
//두 가지 방법을 만들어 본다.
//첫 번째 방법
function shouldUpdate18_1(oldProps, newProps) {
    let k;
    for (k in oldProps) {
        if (oldProps[k] !== newProps[k]) {
            if (k !== 'onClick')
                return true;
        }
    }
    return false;
}
//새로운 속성이 업데이트 되면, souldUpdate 함수는 값이 변경될 때마다 차트를 다시 그린다.
//위와 같은 방법은 차트가 정확하지만 너무 자주 for문을 반복한다.
//이렇게 처리하는 것을 "보수적(conservative) 접근법" 또는 "실패에 닫힌(fail close) 접근법"이라 한다.
//두 번째 방법이다. "실패에 열린 접근법"을 사용하겠다.
function souldUpdate18_2(oldProps, newProps) {
    return (oldProps.xs !== newProps.xs ||
        oldProps.ys !== newProps.ys ||
        oldProps.xRange !== newProps.xRange ||
        oldProps.yRange !== newProps.yRange ||
        oldProps.color !== newProps.color
    //(no check for onClick)
    );
}
//그러나, 이 방법 역시 최선이 아니며, 타입 체커가 대신할 수 있게 하는 것이 좋다.
//다음은 타입체커가 동작하도록 개선한 코드이다.
//핵심은 매핑된 타입과 객체를 사용하는 것이다.
const REQUIRES_UPDATE = {
    xs: true,
    ys: true,
    xRange: true,
    yRange: true,
    color: true,
    onClick: false
};
//[k in keyof ScatterProps_18_2]은 타입체커에게 REQUIRES_UPDATE가 ScatterProps_18_2와
//동일한 속성을 가져야 한다는 정보를 제공한다.
function souldUpdate_18_3(oldProps, newProps) {
    let k;
    for (k in oldProps) {
        if (oldProps[k] !== newProps[k] && REQUIRES_UPDATE[k]) {
            return true;
        }
    }
    return false;
}
/*
function souldUpdate_18_4(oldProps:ScatterProps_18_3, newProps:ScatterProps_18_3){
    let k: keyof ScatterProps_18_3;
    for (k in oldProps) {
        if(oldProps[k] !== newProps[k] && REQUIRES_UPDATE[k]){
            //                            ~~~~~~~~~~~~~~~~~~ ... 'onDoubleClick' 속성이 없습니다.ts(7053)
            return true;
        }
    }
    return false;
}
*/
//이런 방식은 오류를 정확히 잡아 냈다. 속성을 삭제하거나 이름을 바꾸어도 비슷한 오류가 발생한다.
//REQUIRES_UPDATE를 배열형태로도 사용할 수 있는데 
const PROPS_REQUIRES_UPDATE = [
    'xs',
    'ys',
    'xRange',
    'yRange',
    'color'
    //, 'onTripleClick' //--> 새로 추가(이번에는 인터페이스에 에러가 남)
    //  ~~~~~~~~~~~~~~~ '"onTripleClick"' 형식은 'keyof ScatterProps_18_3' 형식에 할당할 수 없습니다.
];
//배열형태의 사용은 함수는 오류가 발생하지 않는다.
//대신 배열객체 내에서 오류가 발생한다.
function souldUpdate18_5(oldProps, newProps) {
    let k;
    for (k in oldProps) {
        if (oldProps[k] !== newProps[k] && PROPS_REQUIRES_UPDATE.indexOf(k) < 0) {
            return true;
        }
    }
    return false;
}
