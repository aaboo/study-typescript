//p116
//아이템 20. 다른 타입에는 다른 변수 사용하기

/* 
 - 변수의 값은 바뀔 수 있지만 타입은 일반적으로 바뀌지 않는다.
 - 혼란을 막기 위해 타입이 다른 값을 다룰 때에는 변수를 재사용하지 않도록 합니다.
 */

//자바스크립트는 한 변수를 다른 목적으로 재사용해도 된다.
function fetchProduct_20(id:string){}
function fetchProductBySerialNumber(id:number){}
/* javascript에서 정상
    let id_20 = "12-34-56";
    fetchProudct_20(id_20);   //string으로 사용
    id_20 = 123456;
    fetchProductBySerialNumber(id_20); //number로 사용
 */

/* typescript에서 오류
    let id_20 = "12-34-56";
    fetchProudct_20(id_20);   //string으로 사용
    id_20 = 123456;
    ~~~~~ : 'number' 형식은 'string' 형식에 할당할 수 없습니다.
    fetchProductBySerialNumber(id_20); //number로 사용
 */

//오류를 해결해 보자
let id_20_1:string|number = "12-34-56";
fetchProduct_20(id_20_1);
id_20_1 = 123456;
fetchProductBySerialNumber(id_20_1);
//모두 정상이다.
/* 
유니온 타입(|)으로 코드가 동작하기는 하겠지만 더 많은 문제가 생길 수 있다.
id를 사용할 때마다 값이 어떤 타입인지 확인해야 하기 때문에 유니온 타입은 
string이나 number 같은 간단한 타입에 비해 다루기 더 어렵다.

차라리 변수를 도입하는 것이 낫다.
 */

const id_20_2 = "12-34-56";
fetchProduct_20(id_20_2);
const serial_20 = 123465;
fetchProductBySerialNumber(serial_20);

/* 
별도의 변수를 사용하는 게 바람직한 이유는 다음과 같다.
 - 서로 관련이 없는 두 개의 값을 분리한다(id와 serial).
 - 변수명을 더 구체적으로 지을 수 있다.
 - 타입 추론을 향상시키며, 타입 구문이 불필요해진다.
 - 타입이 좀 더 간결해진다.(string|number 대신 string과 number를 사용)
 - let 대신 const로 변수를 선언하면 코드가 간결해지고, 타입 체커가 타입을 추론하기에도 좋다.
 */

//그런데 스코프가 다른 영역의 동일한 변수명을 사용할 경우가 있다.
const id_20_3 = "12-34-56";
fetchProduct_20(id_20_3);
{
    const id_20_3 = 123456;//정상
    fetchProductBySerialNumber(id_20_3); //정상
}
/* 
여기서 두 id_20_3 변수는 같지만, 실제로는 아무 관계가 없다.(스코프가 다르기 때문)
그런데, 동일한 변수명에 타입이 다르다면, 타입스크립트코드는 잘 동작할지 몰라도 사람에게 혼란을 줄 수 있다.
추천컨데, 동일한 변수명의 사용은 피하는 것이 좋다.
*/