declare module 'ice-cream_53' {
    //책에서 쓰인 예제 > item_53.js 에서는 import 오류 발생
    const enum Flavor_53c {
        VANILLA = 'vanilla',
        CHOCOLATE = 'chocolate',
        STRAWBERRY = 'strawberry'
    }

    //위의 오류를 방지하기 위한 코드 > item_53.js 에서 import 사용되어짐
    export type Flavor_53c = {
        VANILLA : 'vanilla',
        CHOCOLATE : 'chocolate',
        STRAWBERRY : 'strawberry'
    }
}