"use strict";
//p155
//4장. 타입 설계
/*
누가 코드의 로직(순서도)를 보여 주면서 코드의 타입(테이블)을 감추면 나는 여전히 갸우뚱할 것이다.
하지만 코드의 타입(테이블)을 보여 준다면 코드의 로직(순서도)는 별로 필요하지 않다.
보지 않더라도 명백할 것이기 때문이다.
    - 맨먼스 미신(The Mythical Man Month)

<<맨먼스 미신>>의 저자 프레드 브룩스의 이 말은 오래 되었지만, 지금까지도 유효하다. 연산이 이루어지는
데이터나 데이터 타입을 알 수 없다면 코드를 이해하기 어렵다. 타입 시스템의 가장 큰 장점 중 하나는
데이터 타입을 명확히 알 수 있어 코드를 이해하기 쉽다는 것이다.

다른 장들에서 타입스크립트의 타입의 실질적인 사항을 다루었다. 타입을 사용하고, 추론하고, 선언문을
작성하는 것들. 이번 4장에서는 타입 자체의 설계에 대해 다루어 본다. 참고로 4장의 예제들은 모두
타입스크립트를 염두에 두고 작성했지만, 대부분 다른 언어에도 적용될 수 있는 아이디어이다.

4장을 이해하고 타입을 제대로 작성한다면, 인용문에서 비유한 것처럼 테이블(코드의 타입)뿐만 아니라
순서도(코드의 로직) 역시 쉽게 이해할 수 있을 것으로 기대한다.
*/
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let currentPage = 1;
/*
페이지를 그리는 renderPage_28 함수를 작성할 때는
상태 객체의 필드를 전부 고려해서 상태 표시를 분기해야 한다.
*/
function renderPage_28(state) {
    if (state.error) {
        return `Error! Unabled to load ${currentPage}:${state.error}`;
    }
    else if (state.isLoading) {
        return `Loading ${currentPage}...`;
    }
    return `<h1>${currentPage}</h1>\n${state.pageText}`;
}
/*
코드를 살펴보면 분기조건이 명확히 분리되어 있지 않다는 것을 알 수 있다.
isLoading이 true이고 동시에 error 값이 존재하면 로딩 중인 상태인지 오류가 발생한 상태인지
명확히 구분이 어렵다. 필요한 정보가 부족하기 때문이다.

한편 페이지를 전환하는 changePage_28 함수는 다음과 같다.
*/
function changePage_28(state, newPage) {
    return __awaiter(this, void 0, void 0, function* () {
        state.isLoading = true;
        try {
            const response = yield fetch(getUrlForPage(newPage));
            if (!response.ok) {
                throw new Error(`Unable to load ${newPage}: ${response.statusText}`);
            }
            const text = yield response.text();
            state.isLoading = false;
            state.pageText = text;
        }
        catch (e) {
            state.error = '' + e;
        }
    });
}
const getUrlForPage = (newPage) => newPage;
/*
여기서는 네트워크 요청과정  각각의 상태를 명시적으로 모델링하는 태그된 유니온(또는 구별된 유니온)이
사용되었다. 이번 예제는 상태를 나타내는 타입의 코드 길이가 선 배 길어긴 했지만, 무료한 상태를 허용하지
않도록 크게 개선되었다. 현재 페이지는 발생하는 모든 요청의 상태로서, 명시적으로 모델링되었다. 그 결과로
renerPage_28a 과 changePage_28a 함수는 쉽게 구현할 수 있다.
*/
function renderPage_28a(state) {
    const { currentPage } = state;
    const requestState = state.requests[currentPage];
    switch (requestState.state) {
        case 'pending':
            return `Loading ${currentPage}`;
        case 'error':
            return `Error! Unable to load ${currentPage}: ${requestState.error}`;
        case 'ok':
            return `<h1>${currentPage}</h1>\n${requestState.pageText}`;
    }
}
function changePage_28a(state, newPage) {
    return __awaiter(this, void 0, void 0, function* () {
        state.requests[newPage] = { state: 'pending' };
        state.currentPage = newPage;
        try {
            const response = yield fetch(getUrlForPage(newPage));
            if (!response.ok) {
                throw new Error(`Unable to load ${newPage}: ${response.statusText}`);
            }
            const pageText = yield response.text();
            state.requests[newPage] = { state: 'ok', pageText };
        }
        catch (e) {
            state.requests[newPage] = { state: 'error', error: '' + e };
        }
    });
}
/*
이 데이터 구조가 주어진 상태에서 현재 스틱의 설정을 계산하는 getStrickSetting_28 함수를 작성한다고
가정해 보자.

일단 기장(왼쪽 스틱)이 제어하고 있다고 가정하면 다음처럼 구현할 수 있다.
*/
function getStrickSettring_28(controls) {
    const { leftSideStick, rightSideStick } = controls;
    if (leftSideStick === 0) {
        return rightSideStick;
    }
    return leftSideStick;
}
/*
그러나 이 코드에는 문제가 있다. 외쪽 스틱의 로직과 동일하게 오른쪽 스틱이 중립일 때
왼쪽 스틱 값을 사용해야 한다. 그러므로 오른쪽 스틱에 대한 체크를 코드에 추가해야 한다.
*/
function getStrickSettring_28a(controls) {
    const { leftSideStick, rightSideStick } = controls;
    if (leftSideStick === 0) {
        return rightSideStick;
    }
    else if (rightSideStick === 0) {
        return leftSideStick;
    }
    // ???
}
/*
두 스틱이 모두 중립이 아닌 경우를 고려해 보겠다. 다행히 두 스틱이 비슷한 값이라면 스틱의 각도를
평균해서 계산할 수 있다.
*/
function getStrickSettring_28b(controls) {
    const { leftSideStick, rightSideStick } = controls;
    if (leftSideStick === 0) {
        return rightSideStick;
    }
    else if (rightSideStick === 0) {
        return leftSideStick;
    }
    if (Math.abs(leftSideStick - rightSideStick) < 5) {
        return (leftSideStick + rightSideStick) / 2;
    }
    // ???
}
/*
그러나 두 스틱의 각도가 매우 다른 경우는 해결하기 어렵다. 그렇다고 해결책 없이 조종사에게 오류를
띄운다는 것은 현실적으로 불가능한 일이다. 비행 중이기 때문에 스틱의 각도는 어떻게든 설정되어야 한다.

한편, 비행기가 폭풍에 휘말리자 부기장은 조용히 사이드 스틱을 뒤로 당겼다. 고도는 올라갔지만
결국은 속력이 떨어져서, 스톨(양력을 잃고 힘없이 떨어지는) 상태가 되었고 곧이어 비행기는 추락하기 시작.

조종사들은 비행 중 스톨 상태에 빠지면, 스틱을 앞으로 밀어 비행기가 하강하면서 속력을 다시 높이도록
훈련받는다. 기장으ㄴ 훈련대로 스틱을 앞으로 밀었다. 그러나 부기장은 여전히 스틱을 뒤로 당기고 있었다.
이때 에어버스의 계산 함수는 다음과 같은 모습이었다.
*/
function getStickSetting_28c(controls) {
    return (controls.leftSideStick + controls.rightSideStick) / 2;
}
/*
4장의 처음에 보았던 프레드 브룩스의 인용문에 따라, 이제는 순서도(코드의 로직)가 분명해졌다.
사실 getStickSetting 함수는 전혀 필요 없었다.

타입을 설계할 때는 어떤 값들을 제외할지 신중하게 생각해야 한다. 유효한 상태를 표현하는 값만 허용한다면
모드를 작성하기 쉬워지고 타입 체크가 용이해진다. 유효한 상태만 허용하는 것은 매누 일반적인 원칙이다.
반면 특정한 상황에서 지켜야 할 원칙들도 있는데, 4장의 다른 아이템들에서 다루겠다.
*/ 
