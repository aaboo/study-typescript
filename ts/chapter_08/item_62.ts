//p314
//아이템62. 마이그레이션을 완성하기 위해 noImplicitAny 설정하기

/**
 * noImplicitAny 설정을 활성화하여 마이그레이션의 마지막 단계를 진행해야 한다. noImplicitAny 설정이 안하면
   타입 선언과 관련된 실제 오류가 드러나지 않기 때문이다.
 * noImplicitAny를 전면 적용하기 전에 로컬에서부터 타입 오류를 점진적으로 수정해야 한다. 엄격한 타입 체크를
   적용하기 전에 팀원들이 타입스크립트에 익숙해질 수 있도록 시간을 주자.
 */

/*
프로젝트 전체를 .ts로 전환했다면 매우 큰 진척을 이룬 것이다. 이제 마지막 단계가 남았다.
바로 noImplicitAny를 설정하는 것이다(아이템2). noImplicitAny가 설정되지 않은 상태에서는 타업 선언에서
비롯되는 실제 오류가 숨어 있기 때문에 마이그레이션이 완료되었다고 할 수 없다.

(이번 장의 예제에서는 stric와 noImplicitAny를 동시에 주석을 해야 한다.)


예를 들어 보겠다.

Chart_62 클래스에 속성 타입 선언을 추가할 때 '누락된 모든 멤버 추가'라는 빠른 수정 기능을 사용했고(아이템61),
문맥 정보가 부족ㅎ해서 indices는 any 타입으로 추론되었다.
*/
class Chart_62 {
    indices: any;
    //...
}
/*
stric와 noImplicitAny를 동시에 주석처리하고
indices는 숫자의 배열인 것처럼 보이므로 number[] 타입으로 수정해 보겠다.
*/
class Chart_62a {
    indices: number[];
    constructor(){
        this.indices = [];
    }
    // ...
    getRange(){
        for(const r of this.indices){
            /*
            const low = r[0]; //주석처리 후 정상: 타입이 number[]
                        ~~~~ 주석처리 해제 후 오류:
                        '0' 형식의 식을 'Number' 인덱스 형식에 사용할 수 없으므로
                        요소에 암시적으로 'any' 형식이 있습니다.
            const high = r[1]; //주석처리 후 정상: 타입이 number[]
                         ~~~~ 주석처리 해제 후 오류:
                         '1' 형식의 식을 'Number' 인덱스 형식에 사용할 수 없으므로
                         요소에 암시적으로 'any' 형식이 있습니다.
            */
        }
    }
}
/*
low와 high는 number[] 타입으로 정상이다.
하지만 stric과 noImplicitAny의 주석을 풀면 오류가 발생한다.

처음에는 noImplicitAny를 로컬에만 설정하고 작업하는 것이 좋다.

noImplicitAny 는 상당히 엄격한 설정이기 때문에, strictNullchecks 같은 설정을 적용하지 않아도 
대부분의 타입 체크를 적용한 것으로 볼 수 있다. 

최종적으로 가장 강력한 타입체크 설정은 "stric":true 이다. 

타입체크의 강도는 팀 내의 모든 사람이 타입스크립트에 익숙해진 다음에 조금씩 높이는 것이 낫다. ()
*/