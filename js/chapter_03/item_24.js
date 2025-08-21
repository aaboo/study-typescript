"use strict";
//p131
//아이템24. 일관성 있는 별칭 사용하기
/**
 * 별칭은 타입스크립트가 타입을 좁히는 것을 방해한다. 따라서 변수에 별칭을 사용할 때는 일관되게 사용해야 함
 * 비구조화 문법을 사용해서 일관된 이름을 사용하는 것이 좋다.
 * 함수 호출이 객체 속성의 타입 정제를 무효화할 수 있다는 점을 주의해야 한다.
   속성보다 지역 변수를 사용하면 타입 정제를 믿을 수 있다.
*/
/*
어떤 값에 새 이름을 할당하는 예제를 보자
*/
const borough_24 = { name: 'Brooklyn', location: [40.688, -73979] };
const loc_24 = borough_24.location;
/*
borough_24.location 배열에 loc이라는 별칭(alias)을 만들었다.
별칭의 값을 변경하면 원래 속성값에서도 변경된다.
*/
loc_24[0] = 0;
console.log(borough_24.location);
/*
다각형의 기하학적 구조는 exterior와 holes 속성으로 정의된다.
bbox는 필수가 아닌 최적화 속성이다.
bbox 속성을 사용하면 어떤 점이 다각형에 포함되는지 빠르게 체크할 수 있다.
*/
function isPointInPolygon_24(polygon, pt) {
    if (polygon.bbox) {
        if (pt.x < polygon.bbox.x[0] || pt.x > polygon.bbox.x[1]
            || pt.y < polygon.bbox.y[0] || pt.y > polygon.bbox.y[1]) {
            return false;
        }
    }
    // ...
}
/*
이 코드는 잘 동작하지만(타입체크도 통과) 반복되는 부분이 존재한다.
특히 polygon.bbox는 3줄에 걸쳐 5번이나 등장한다.
다음 코드는 중복을 줄이기 위해 임시 변수를 뽑아낸 모습이다.
*/
function isPointInPolygon_24a(polygon, pt) {
    const box = polygon.bbox;
    if (polygon.bbox) {
        /*
        if(pt.x < box.x[0] || pt.x > box.x[1] || pt.y < box.y[0] || pt.y > box.y[1]){
                //~~~                ~~~                ~~~                ~~~
                //'box'은(는) 'undefined'일 수 있습니다.
            return false;
        }
        */
    }
}
/*
위의 경우 타입체커가 box에 대한 undfined을 오류로 표기한다.
if(polygon.bbox)를 if(box)로 대처해 보자
*/
function isPointInPolygon_24b(polygon, pt) {
    const box = polygon.bbox;
    if (box) {
        if (pt.x < box.x[0] || pt.x > box.x[1] || pt.y < box.y[0] || pt.y > box.y[1]) {
            return false;
        }
    }
}
/*
타입체커의 문제는 해결되었지만 코드를 읽는 사람들에게는 문제가 남아 있다.
box와 bbox는 같은 값인데 다른 이름을 사용한 것이다.

객체 비구조화를 이용하면 보다 간결한 문법으로 일관된 이름을 사용할 수 있다.
배열과 중첩된 구조에서도 역시 사용할 수 있다.
*/
function isPointInPolygon_24c(polygon, pt) {
    const { bbox } = polygon;
    if (bbox) {
        const { x, y } = bbox;
        if (pt.x < x[0] || pt.x > x[1] || pt.y < y[0] || pt.y > y[1]) {
            return false;
        }
    }
}
const { bbox } = polygon_24;
if (!bbox) {
    console.log(polygon_24); //polygon.bbox가 채워진다.        
    //이제 polygon.bbox와 bbox는 다른 값을 참조한다.
}
/*
타입스크립트의 제어흐름분석은 지역변수에는 꽤 잘 동작한다.
그러나 객체 속성에서는 주의해야 한다.
*/
function fn_24(p) { }
polygon_24.bbox; //bbox 타입이 BoundingBox_24 | undefined
if (polygon_24.bbox) {
    polygon_24.bbox; //bbox 타입이 BoundingBox_24
    fn_24(polygon_24);
    polygon_24.bbox; //bbox 타입이 BoundingBox_24
}
/*
fn_24(poygon_24) 호출은 polygon_24.bbox를 제거할 가능성이 있으므로
타입을 BoundingBox | undefined로 되돌리는 것이 안전하다.
그러나 함수를 호출할 때마다 속성 체크를 반복해야 하기 때문에 좋지 않다.
그래서 타입스크립트는 함수가 타입 정제를 무효화히지 않는다고 가정한다.
그러나 실제로는 무효화될 가능성이 있다.
polygon_24.bbox로 사용하는 대신 bbox 지역 변수로 뽑아내서 사용하면
bbox 타입은 정확히 유지되지만, polygon_24.bbox의 값과 같게 유지되지 않을 수 있다.
*/ 
