"use strict";
//p136
//아이템25. 비동기 코드에는 콜백 대신 async 함수 사용하기
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/**
 * 콜백보다는 프로미스를 사용하는 게 코드 작성과 타입 추론 면에서 유리하다.
 * 가능하면 프로미스를 생성하기보다는 async와 await를 사용하는 것이 좋다.
   간결하고 직관적인 코드를 작성할 수 있고 모든 종류의 오류를 제거할 수 있다.
 * 어떤 함수가 프로미스를 반환한다면 async로 선언하는 것이 좋다.
*/
/*
과거의 자바스크립트에서는 비동기 동작을 모델링하기 위해 콜백을 사용했다.
그렇기 때문에 악명 높은 '콜백 지옥(callback hell)'을 필연적으로 마주할 수 밖에 없었다.
*/
const ds = this;
const url1 = "";
const url2 = "";
const url3 = "";
const fetchUrl_25 = (url, callback) => {
    if (callback)
        callback.call(ds, url);
};
fetchUrl_25(url1, function (response1) {
    fetchUrl_25(url2, function (response2) {
        fetchUrl_25(url3, function (response3) {
            console.log(3);
            //...
        });
        console.log(2);
    });
    console.log(1);
});
console.log(4);
/*결과값
4
3
2
1
*/
/*
로그에서 보면 알 수 있듯이, 실행의 순서는 코드의 순서와 반대이다.
이러한 콜백이 중첩된 코드는 직관적으로 이해하기 어렵다.
요청들을 병렬로 실행하거나 오류 상황을 빠져나오고 싶다면 더욱 혼란스러워진다.

ES2015는 콜백 지옥을 극복하기 위해 프로미스(promise) 개념을 도입했다.
promise는 미래에 가능해질 어떤 것을 나타낸다.(future라고 부르기도 한다.)
다음은 프로미스를 사용해 앞의 코드를 수정한 것이다.
*/
const page1Promise_25 = fetch(url1);
page1Promise_25.then(response1 => {
    return fetch(url2);
}).then(response2 => {
    return fetch(url3);
}).then(response3 => {
    //...
}).catch(error => {
    //...
});
/*
코드의 중첩도 적어졌고 실행 순서도 코드 순서와 같아졌다.
또한 오류를 처리하기도, Promise.all 같은 고급 기법을 사용하기도 더 쉬워졌다.

ES2017에서는 async와 await 키워드를 도입하여 콜백 지옥을 더욱 간단하게 처리할 수 있게 했다.
*/
function fetchPages_25() {
    return __awaiter(this, void 0, void 0, function* () {
        const response1 = yield fetch(url1);
        const response2 = yield fetch(url2);
        const response3 = yield fetch(url3);
        //...
    });
}
/*
await 키워드는 각각의 프로미스가 처리(resolve)될 때까지 fetchPages_25 함수의 실행을 멈춘다.
async 함수 내에서 await 중인 프로미스가 거절(reject)되면 예외를 던진다.
이를 통해 일반적인 try/catch 구문을 사용할 수 있다.
*/
function fetchPages_25a() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response1 = yield fetch(url1);
            const response2 = yield fetch(url2);
            const response3 = yield fetch(url3);
        }
        catch (e) {
            //...
        }
    });
}
/*
ES5 또는 더 이전 버전을 대상으로 할 때, 타입스크립트 컴파일러는 async와 await가 동작하도록
정교한 변환을 수행한다.
다시 말해, 타입스크립트는 런타임에 관계없이 async/await를 사용할 수 있다.
콜백보다는 프로미스나 async/await를 사용해야 하는 이유는 다음과 같다.

 * 콜백보다는 프로미스가 코드를 작성하기 쉽다.
 * 콜백보다는 프로미스가 타입을 추론하기 쉽다.
  
예를 들어, 병렬로 페이지를 로드하고 싶다면 Promise.all을 사용해서 프로미스를 조합하면 된다.
*/
function fetchPages_25b() {
    return __awaiter(this, void 0, void 0, function* () {
        const [response1, response2, response3] = yield Promise.all([
            fetch(url1), fetch(url2), fetch(url3)
        ]);
        //...
    });
}
/*
이런 경우에는 await와 구조분해할당이 찰떡궁합이다.

타입스크립트는 세 가지 repponse 변수가 각각의 타입을 Response로 추론한다.
그러나 콜백 스타일로 동일한 코드를 작성하려면 더 많은 코드와 타입 구문이 필요하다.
*/
function fetchPages_25d() {
    let numDone = 0;
    const responses = [];
    const done = () => {
        const [response1, response2, response3] = responses;
        //...
    };
    const urls = [url1, url2, url3];
    urls.forEach((url, i) => {
        fetchUrl_25(url, function () {
            responses[i] = url;
            numDone++;
            if (numDone === urls.length)
                done();
        });
    });
}
/*
이 코드에 오류 처리를 포함하거나 Promise.all 같은 일반적인 코드로 확장하는 것은 쉽지 않다.
한편 입력된 프로미스들 중 첫 번째가 처리될 때 완료되는 Promise.race도 타입 추론과 잘 맞는다.
Promise.race를 사용하여 프로미스에 타임아웃을 추가하는 방법은 흔하게 사용되는 패턴이다.
*/
function timeout_25(millis) {
    return new Promise((resolve, reject) => {
        setTimeout(() => reject('timeout'), millis);
    });
}
function fetchWithTimeout_25(url, ms) {
    return __awaiter(this, void 0, void 0, function* () {
        return Promise.race([fetch(url), timeout_25(ms)]);
    });
}
/*
타입 구문이 없어도 fetchWithTimeout_25의 반환 타입은 Promise<Response>로 추론된다.
추론이 동작하는 이유를 살펴보면 흥미로운 점을 발견할 수 있다.
Promise.race의 반환 타입은 입력 타입들이 유니온이고, 이번 경우는 Promise<Response|never>가 된다.
그러나 never(공집합)와의 유니온은 아무런 효과가 없으미로, 결과가 Promise<Response>로 간단해진다.
프로미스를 사용하면 타입스크립트의 모든 타입 추론이 제대로 동작한다.

가끔 프로미스를 직접 생성해야 할 때, 특히 setTimeout과 같은 콜백 API를 래핑할 경우가 있다.
그러나 선택의 여지가 있다면 일반적으로 프로미스를 생성하기보다는 async/awiat를 사용해야 한다.
그 이유는 다음 두 가지다.

 * 일반적으로 더 간결하고 직관적인 코드가 된다.
 * async 함수는 항상 프로미스를 반환하도록 강제된다.

*/
//function getNumber_25():Promise<number>
function getNumber_25() {
    return __awaiter(this, void 0, void 0, function* () {
        return 42;
    });
}
/*
async 화살표 함수를 만들 수도 있다.
*/
const getNumber_25a = () => __awaiter(void 0, void 0, void 0, function* () { return 42; }); //getNumber_25a 타입이 () => Promise<number>
/*
프로미스를 직접 생성하면 다음과 같다.
*/
const getNumber_25b = () => Promise.resolve(42); //getNumber_25b 타입이 () => Promise<number>
/*
즉시 사용 가능한 값에도 프로미스를 반환하는 것이 이상하게 보일 수 있지만,
실제로는 비동기 함수로 통일하도록 강제하는 데 도움이 된다.
함수는 항상 동기 또는 항상 비동기로 실행되어야 하며 절대 혼용해서는 안된다.
예를 들어 fetchUrl_25 함수에 캐시를 추가하기 위해 다음처럼 시도해 봤다고 가정해 보자
*/
//이렇게 하지 맙시다!
const _cache_25 = {};
function fetchWithCache_25(url, callback) {
    if (url in _cache_25) {
        callback(_cache_25[url]);
    }
    else {
        fetchUrl_25(url, text => {
            _cache_25[url] = text;
            callback(text);
        });
    }
}
/*
코드가 최적화된 것처럼 보일지 몰라도, 캐시된 경우 콜백 함수가 동기로 호출되기 때문에
fetchWithCache_25 함수는 이제 사용하기가 무척 어려워진다.
*/
let requestStatus_25;
function getUser_25(userId) {
    fetchWithCache_25(`/user/${userId}`, profile => {
        requestStatus_25 = 'success';
    });
    requestStatus_25 = 'loading';
}
/*
getUser_25를 호출한 후에 requestStatus_25의 값은 온전히 profile이 캐시되었는지 여부에 달려있다.
캐시되어 있지 않다면 requestStatus_25는 조만간 'success'가 된다.
캐시되어 있다면 'success'가 되고 나서 바로 'loading'으로 다시 돌아가 버린다.

async를 두 함수에 모두 사용하면 일관적인 동작을 강제하게 된다.
*/
const _cache_25a = {};
function fetchWithCache_25a(url) {
    return __awaiter(this, void 0, void 0, function* () {
        if (url in _cache_25a) {
            return _cache_25a[url];
        }
        const reponse = yield fetch(url);
        const text = yield reponse.text();
        _cache_25a[url] = text;
        return text;
    });
}
let requestStatus_25a;
function getUser_25a(userId) {
    return __awaiter(this, void 0, void 0, function* () {
        requestStatus_25a = 'loading';
        const profile = yield fetchWithCache_25a(`/user/${userId}`);
        requestStatus_25a = 'success';
    });
}
/*
아제 requestStatus_25a가 'success'로 끝나는 것이 명백해졌다.
콜백이나 프로미스를 사용하면 실수로 반(half)동기 코드를 작성할 수 있지만, async를 사용하면
항상 비동기 코드를 작성하는 셈이다.

async 함수에서 프로미스를 반환하면 또 다른 프로미스로 래핑되지 않는다.
반환 타입은 Promise<Promise<T>>가 아닌 Promise<T>가 된다.
타입스크립트를 사용하면 타입 정보가 명확히 드러나기 때문에 비동기 코드의 개념을 잡는데 도움이 된다.
*/
//function getJSON_25(url:string):Promise<any>
function getJSON_25(url) {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch(url);
        const jsonPromise = response.json();
        return jsonPromise;
    });
}
