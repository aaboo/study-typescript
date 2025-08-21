//p162
//아이템29. 사용할 때는 너그럽게, 생성할 때는 엄격하게

/**
 * 보통 매개변수 타입은 반환 타입에 비해 범위가 넓은 경향이 있다. 선택적 속성과 유니온 타입은
   반환 타입보다 매개변수 타입에 더 일반적이다.
 * 매개변수와 반환 타입의 재사용을 위해서 기본 형태(반환 타입)와 느슨한 형태(매개변수 타입)를 
   도입하는 것이 좋다.
 */
/*
이번 장의 제목은 TCP와 관련해서 존 포스텔(Jon Postel)이 쓴 "견고성 원칙"(robustness principle)
또는 "포스텔의 법칙"(Postel's Law)에서 영감을 얻었다

    TCP 구현체는 견고성의 일반적 원칙을 따라야 한다. 
    당신의 작업은 엄격하게 하고, 다른 사람의 작업은 너그럽게 받아들여야 한다.

함수의 시그니처에도 비슷한 규칙을 적용해야 한다. 함수의 매개변수는 타입의 범위가 넓어도 되지만,
결과를 반환할 때는 일반적으로 타입의 범위가 더 구체적이어야 한다.

예를 들어 3D 매핑 API는 카메라의 위치를 지정하고 경계 박스의 뷰포트를 계산하는 방법을 보자

*/
type LngLat_29 = 
    {lng:number; lat:number;}
    | {lon:number; lat:number;}
    | [number, number];
type LngLatBounds_29 =
    {northeast: LngLat_29, southwest:LngLat_29}
    | [LngLat_29, LngLat_29]
    | [number, number, number, number]
    | null;

interface CameraOptions_29 {
    center?:LngLat_29;
    zoom?:number;
    bearing?:number;
    pitch?:number;
}
declare function setCamera_29(camera: CameraOptions_29):void;
declare function viewportForBounds_29(bounds: LngLatBounds_29):CameraOptions_29;

/*-----------------------------------------------------
예제를 위해 아래 라이브러리를 추가해 줘야 한다.

    cd D:\VANDEV2WEB\workspace\HTML\typeScript
    npm install --save-dev @types/geojson

-----------------------------------------------------*/

import {Feature} from 'geojson';

function calculateBoundingBox_29(f:Feature): LngLatBounds_29 {
    let box: LngLatBounds_29 = null;
    const helper = (coords:any[])=>{
        // ...
    }
    const {geometry} = f;
    if(geometry){
        if(geometry.type === 'GeometryCollection'){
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
function focusOnFeature_29(f:Feature){
    const bounds = calculateBoundingBox_29(f);
    const camera = viewportForBounds_29(bounds);
    setCamera_29(camera);
    /*
    const {center:{lat, lng}, zoom} = camera;
                   ~~~       : 'LngLat_29 | undefined' 형식에 'lat' 속성이 없습니다.
                        ~~~  : 'LngLat_29 | undefined' 형식에 'lng' 속성이 없습니다.
    */
    const {zoom} = camera;
    zoom; //타입이 number | undefined
    /*
    window.location.search = `?v=@${lat},${lng}z${zoom}`; //위의 오류로 역시 오류
    */
}
/*
이 예제의 오류는 lat과 lng속성이 없고 zoom 속성만 존재하기 때문에 발생했지만,
zoom 타입이 number | undefined로 추론되는 것 역시 문제이다. 근본적인 문제는 
viewportForBounds_29의 타입 선언이 사용될 때뿐만 아니라 만들어질 때에도
너무 자유롭다는 것이다. camera 값을 안전한 타입으로 사용하는 유일한 방법은 유니온 타입의
각 요소별로 코드를 분기하는 것이다.(아이템22)

수많은 선택적 속성을 가지는 반환 타입과 유니온 타입은 viewportForBounds_29를
사용하기 어렵게 만든다. 매개변수 타입의 범위가 넓으면 사용하기 편리하지만, 반환 타입의
범위가 넓으면 불편해진다. 즉, 사용하기 편리한 API일수록 반환 타입이 엄격해야 한다.

유니온 타입의 요소별 분기를 위한 한 가지 방법은, 좌표를 위한 기본 형식을 구분하는 것이다.
배열과 배열 같은 것(array-like)의 구분을 위해 자바스크립트의 관례에 따라(아이템16),
LngLat와 LngLatLike를 구분할 수 있다. 또한 setCamera_29 함수가 매개변수로 받을 수
있도록, 완전하게 정의된 Camera 타입과 Cameara 타입이 부분적으로 정의된 버전을
구분할 수도 있다.
*/
interface LngLat_29a {lng:number; lat:number;};
type LngLatLike_29 = LngLat_29a | {lon:number; lat:number;} | [number, number];
interface Camera_29a {
    center: LngLat_29a;
    zoom: number;
    bearing: number;
    pitch: number;
}
interface CameraOptions_29a extends Omit<Partial<Camera_29a>, 'center'>{
    center?:LngLatLike_29;
}
type LngLatBounds_29a = 
    {northeast:LngLatLike_29, southwest:LngLatLike_29}
    | [LngLatLike_29, LngLatLike_29]
    | [number, number, number, number]
    | null;
declare function setCamera_29a(camera:CameraOptions_29a):void;
declare function viewportForBounds_29a(bounds:LngLatBounds_29a):Camera_29a;
/*
Camera_29a가 너무 엄격하므로 조건을 완화하여 느슨한 CameraOptions_29a 타입으로 만들었다.

setCamera_29 매개변수 타입의 center 속성에 LngLatLike_29 객체를 허용하기 때문에
Partial<Camera>를 사용하면 코드가 동작하지 않는다. 그리고 LngLatLike_29가 LngLat_29a의
부분집합이 아니라 상위집합이기 때문에 CameraOptions_29a extends Partial<Camera_29a>를
사용할 수 없다.(아이템7) 너무 복잡해 보인다면 약간의 반복 작업을 해야겠지만 명시적으로 타입을
추출해서 다음처럼 타입을 작성할 수도 있다.
*/
interface CameraOptions_29b {
    center?: LngLatLike_29;
    zoom?: number;
    bearing?: number;
    pitch?: number;
}
/*
앞에서 설명한 CameraOptions_29a를 선언하는 두 가지 방식 모두 focusOnFeature_29 함수가 타입 체커를
통과할 수 있게 된다.
*/
function focusOnFeature_29a(f:Feature){
    const bounds = calculateBoundingBox_29(f);
    const camera = viewportForBounds_29a(bounds);
    setCamera_29a(camera);
    const {center:{lat, lng}, zoom} = camera; //정상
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