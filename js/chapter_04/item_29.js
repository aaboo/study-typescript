"use strict";
//p162
//아이템29. 사용할 때는 너그럽게, 생성할 때는 엄격하게
Object.defineProperty(exports, "__esModule", { value: true });
function calculateBoundingBox_29(f) {
    let box = null;
    const helper = (coords) => {
        // ...
    };
    const { geometry } = f;
    if (geometry) {
        if (geometry.type === 'GeometryCollection') {
            throw new Error('GeometryCollections are not supported.');
        }
        helper(geometry.coordinates); //정상
    }
    return box;
}
/*
GeoJSON 기능을 지원하도록 뷰포트를 조절하고, 새 뷰포트를 URL에 저장하는 함수를
작성해 보겠다.
*/
function focusOnFeature_29(f) {
    const bounds = calculateBoundingBox_29(f);
    const camera = viewportForBounds_29(bounds);
    setCamera_29(camera);
    /*
    const {center:{lat, lng}, zoom} = camera;
                   ~~~       : 'LngLat_29 | undefined' 형식에 'lat' 속성이 없습니다.
                        ~~~  : 'LngLat_29 | undefined' 형식에 'lng' 속성이 없습니다.
    */
    const { zoom } = camera;
    zoom; //타입이 number | undefined
    /*
    window.location.search = `?v=@${lat},${lng}z${zoom}`; //위의 오류로 역시 오류
    */
}
;
/*
앞에서 설명한 CameraOptions_29a를 선언하는 두 가지 방식 모두 focusOnFeature_29 함수가 타입 체커를
통과할 수 있게 된다.
*/
function focusOnFeature_29a(f) {
    const bounds = calculateBoundingBox_29(f);
    const camera = viewportForBounds_29a(bounds);
    setCamera_29a(camera);
    const { center: { lat, lng }, zoom } = camera; //정상
    zoom; //타입이 number
    window.location.search = `?v=@${lat},${lng}z${zoom}`;
}
/*
이번에는 zoom의 타입이 number|undefined가 아니라 number이다. 이제 viewportForBounds_29a 함수를
사용하기 훨씬 쉬워졌다. 그리고 bounds를 생성하는 다른 함수가 있다면 LngLatBounds와
LngLatBoundsLike를 구분할 수 있도록 새로운 기본 형식을 도입해야 한다.

앞에 등장한 것처럼 경계 박스의 형태를 19가지나 허용하는 것은 좋은 설계가 아니다. 그러나 다양한
타입을 허용해야만 하는 라이브러리의 타입 선언을 작성하고 있다면, 어쩔 수 없이 다양한 타입을
허용해야 하는 경우가 생긴다. 하지만 그때도 19가지 반환 타입이 나쁜 설계라는 사실을 잊어서는 안된다.
*/ 
