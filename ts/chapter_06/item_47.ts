//p238
//아이템47. 공개 API에 등장하는 모든 타입을 익스포트하기
/**
 * 공개 메서드에 등장한 어떤 형태의 타입이든 익스포트하자. 어차피 라이브러리 사용자가 추출할 수 있으므로,
   익스포트하기 쉽게 만드는 것이 좋다.
 */
/*
타입스크립트를 사욯하다보면, 서드파티의 모듈에서 익스포트되지 않은 타입 정보가 필요한 경우가 생긴다.
다행히 타입 간의 매핑을 해 주는 도구가 많이 있으며, 웬만하면 필요한 타입을 참조하는 방법을 찾을 수 있다.
다른 관점으로 보면, 라이브러리 제작자는 프로젝트 초기에 타입 익스포트부터 작성해야 한다는 의미이다.
만약 함수의 선언에 이미 타입정보가 있다면 제대로 익스포트되고 있는 것이며, 타입 정보가 없다면 타입을
명시적으로 작성해야 한다.

만약 어떤 타입을 숨기고 싶어서 익스포트하지 않았다고 가정해 보겠다.
*/
interface SecretName_47 {
    first: string;
    last: string;
}

interface SecretSanta_47 {
    name: SecretName_47;
    gift: string;
}

export function getGift_47(name:SecretName_47, gift:string):SecretSanta_47 {
    const result = {
        name: name,
        gift: gift
    }
    return result;
}
/*
해당 라이브러리 사용자는 SecretName_47 또는 SecretSanta_47 을 직접 임포트할 수 없고, getGift_47만
임포트 가능하다. 그러나 타입들은 익스포트된 함수 시그니처에 등장하기 때문에 추출해 낼 수 있다. 
추출하는 한 가지 방법은 Parameters와 ReturnType 제너릭 타입을 사용하는 것이다.
*/
type MySanta = ReturnType<typeof getGift_47>;   //SecretSanta_47
type MyName = Parameters<typeof getGift_47>[0]; //SecretName_47
/*
ReturnType 은 함수의 반환값을 리턴하는 내장 함수
    type Func = () => string;
    type Result = ReturnType<Func>; //string
Parameters 는 함수의 매개변수 타입을 배열로 추출
    type Func = (a:number, b:string) => void;
    type Params = Parameters<Func>; //[a: number, b: string]    
*/