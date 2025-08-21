"use strict";
//p169
//아이템31. 타입 주변에 null값 배치하기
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
 * 한 값의 null 여부가 다른 값의 null 여부에 함시저긍로 관련되도록 설계하면 안된다.
 * API작성 시에는 반환 타입을 큰 객체로 만들고 반환 타입 전체가 null이거나 null이 아니게 만들어야 한다.
   사람과 타입 체커 모두에게 명료한 코드가 될 것이다.
 * 클래스를 만들 때는 필요한 모든 값이 준비되었을 때 생성하여 null이 존재하지 않도록 하는 것이 좋다.
 * strictNullChecks를 설정하면 코드에 많은 오류가 표시되겠지만, null값과 관련된 문제점을
   찾아낼 수 있기 때문에 반드시 필요하다.

 */
function extent_31(nums) {
    let min, max;
    for (const num of nums) {
        if (!min) {
            min = num;
            max = num;
        }
        else {
            min = Math.min(min, num);
            /*
            max = Math.max(max, num); //오류
                           ~~~
                           'undefined' 형식의 인수는 'number' 형식의 매개 변수에 할당될 수 없습니다.
            
            */
        }
        return [min, max];
    }
}
/*
strictNullChecks 설정을 켜면 두 가지 문제점이 드러난다.
 - 최솟값이나 최댓값이 0인 경우, 값이 덧씌워져 버린다. 예를 들어, extent([0,1,2])의 결과는
   [0,2]가 아니라 [1,2]가 된다.
 - nums 배열이 비어 있다면 함수는 [undefined, undefined]를 반환한다.
 
extent_31의 반환 타입이 (number | undefined)[] 로 추론되어서 설계적 결함이 분명해졌다.
이제는 extent_31를 호출하는 곳마다 타입 오류의 형태로 나타난다.
*/
/*
const [min, max] = extent_31([0,1,2]);
      ~~~~~~~~~~
      '(number | undefined)[] | undefined' 형식에는 반복기를 반환하는
      '[Symbol.iterator]()' 메서드가 있어야 합니다.

const span_31 = max = min;
                ~~~ : 상수이므로 'max'에 할당할 수 없습니다.
*/
/*
다른 방법을 찾아보겠다. min과 max를 한 객체 안에 넣고 null이거나 null이 아니게 한다.
*/
function extent_31a(nums) {
    let result = null;
    for (const num of nums) {
        if (!result) {
            result = [num, num];
        }
        else {
            result = [Math.min(num, result[0]), Math.max(num, result[1])];
        }
    }
    return result;
}
/*
const [min_31a, max_31a] = extent_31a([0,1,2]);
      ~~~~~~~~~~
    '[number, number] | null' 형식에는 반복기를 반환하는 '[Symbol.iterator]()' 메서드가 있어야 합니다.
const span_31a = max - min;
*/
/*
extent_31a의 반환 타입인 '[number, number] | null' 에서는 const [min, max] 와 같은
"구조 분해 할당" 방식을 적용하면 에러가 난다. 정상적으로 만들기 위해서는 null 이 없는 타입으로
변경해야한다.
*/
//if문으로 range를 체크하는 방법
const range_31a = extent_31a([0, 1, 2]);
if (range_31a) {
    const [min_30a, max_30a] = range_31a; //range 타입이 [number, number]
    const span_31a = max_30a - min_30a;
}
//extent 함수 내의 result의 기본 값을 할당해 주기
function extent_31b(nums) {
    let result = [0, 0];
    for (const num of nums) {
        if (!result) {
            result = [num, num];
        }
        else {
            result = [Math.min(num, result[0]), Math.max(num, result[1])];
        }
    }
    return result;
}
const range_31b = extent_31b([0, 1, 2]);
const [min_31b, max_31b] = range_31b; //정상
const span_31a = max_31b - min_31b; //정상
function fetchUrl_31(userId) {
    return {
        id: userId,
        name: userId + "Name"
    };
}
function fetchPostsForUser_31(userId) {
    const postTemp = { id: userId, title: "title", content: "content" };
    return [postTemp, postTemp];
}
class UserPosts_31 {
    constructor() {
        this.user = null;
        this.posts = null;
    }
    init(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return Promise.all([
                () => __awaiter(this, void 0, void 0, function* () { return this.user = yield fetchUrl_31(userId); }),
                () => __awaiter(this, void 0, void 0, function* () { return this.posts = yield fetchPostsForUser_31(userId); })
            ]);
        });
    }
    getUserName() {
        // ...?
    }
}
/*
두 번의 네트워크 요청이 로드되는 동안 user와 posts 속성은 null 상태이다.
어떤 시점에는 둘 다 null이거나, 둘 중 하나만 null이거나, 둘 다 null이 아닐 것이다.
총 네 가지 경우가 존재한다. 속성값의 불확실성이 클래스의 모드 ㄴ메서드에 나쁜 영향을 미친다.
결국 null 체크가 난무하고 버그를 양산하게 된다.

설계를 개선해 보자. 필요한 데이터가 모두 준비어야지 클래스가 만들어 지도록 바꾸어 보겠다.
*/
class UserPosts_31a {
    constructor(user, posts) {
        this.user = user;
        this.posts = posts;
    }
    init(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const [user, posts] = yield Promise.all([
                fetchUrl_31(userId),
                fetchPostsForUser_31(userId)
            ]);
            return new UserPosts_31a(user, posts);
        });
    }
    getUserName() {
        return this.user.name;
    }
}
/*
await를 Promise.all 앞으로 옮김으로써 user, posts의 값이 동기적<unasync>으로 동시에 생성되었다.

이제 UsersPosts 클래스는 완전히 null이 아니게 되었고, 메서드를 작성하기 쉬워졌다. 물론
이 경우에도 데이터가 부분적으로 준비되었을 때 작업을 시작해야 한다면, null과 null이 아닌 경우의 상태를
다루어야 한다.

(null인 경우가 필요한 속성은 프로미스로 바꾸면 안된다. 코드가 매우 복잡해지며 모든 메서드가
비동기로 바뀌어야 한다. 데이터를 사용하는 클래스에서는 반대로 코드가 복잡해지는 효과를 내기도 한다.)
*/ 
