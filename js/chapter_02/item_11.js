"use strict";
//p61
//아이템 11. 잉여 속성 체크의 한계 인지하기
/*
    - 잉여 속성: 인터페이스에 정의되지 않은 속성
    - 잉여 속성을 엄격 또는 느슨하게(?:) 적용하는 방법을 알아본다.
*/
const r_11 = {
    numDoors: 1,
    ceilingHeightFt: 10,
    //    elephant: 'present' 
    //    ~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있으며 'Room_11' 형식에 'elephant'이(가) 없습니다.ts(2353)
};
const obj_11 = {
    numDoors: 1,
    ceilingHeightFt: 10,
    elephant: 'present' //잉여 리터럴
};
const rr_11 = obj_11; //(정상) obj_11는 Room_11 타입의 부분집합을 포함하므로 타입체커 통과
function createWindow_11(options) {
    if (options.darkMode) {
    }
}
createWindow_11({
    title: 'Spider Solitaire',
    //    darkmode: true 
    //    ~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있지만 'Options_11' 형식에 'darkmode'이(가) 없습니다. 'darkMode'을(를) 쓰려고 했습니까?ts(2561)
});
const o1 = document; //정상
const o2 = new HTMLAnchorElement; //정상
//const o3: Options_11 = { darkmode:true, title:'Ski Free' }
//                         ~~~~~~~~ : 개체 리터럴은 알려진 속성만 지정할 수 있지만 'Options_11' 형식에 
//                                    'darkmode'이(가) 없습니다. 'darkMode'을(를) 쓰려고 했습니까?
const o4 = { darkmode: true, title: 'Ski Free' }; //정상
const o5 = o4; //정상
const o6 = { darkmode: true, title: 'Ski Free' }; //(정상) 타입단언인 경우 통과된다.
const o = { darmode: true }; //정상
const opts = { logScale: true }; //정상
//const o7:LineChartOptions_11 = opts;
//      ~~ '{ logScale: boolean; }' 유형에 'LineChartOptions_11' 유형과 공통적인 속성이 없습니다.
