//p147
//아이템27. 함수형 기법과 라이브로 타입 흐름 유지하기

/**
 * 타입 흐름을 개선하고, 가독성을 높이고, 명시적인 타입 구문의 필요성을 줄이기 위해 직접 구현하기보다는
   내장된 함수형 기법과 로대시 같은 유틸리티 라이브러리를 사용하는 것이 좋다.
*/

/*
jQuery, lodash와 같은 외부 라이브러리를 타입스크립트와 함께 사용하는 방법을 살펴본다.

CSV 파일을 파싱하는 코드를 만들려고 한다.
*/
const csvData_27 = "...";
const rawRows_27 = csvData_27.split('\n');
const headers_27 = rawRows_27[0].split(',');

const rows_27 = rawRows_27.slice(1).map(rowStr=>{
    const row = {};
    rowStr.split(',').forEach((val,j)=>{
        /*
        row[headers_27[j]] = val;        
        ~~~~~~~~~~~~~~~~~~
        'string' 형식의 식을 '{}' 인덱스 형식에 사용할 수 없으므로 요소에 암시적으로 'any' 형식이 있습니다.
        '{}' 형식에서 'string' 형식의 매개 변수가 포함된 인덱스 시그니처를 찾을 수 없습니다.ts(7053)
        */
    });
    return row;
})

/*
const rows_27a = rawRows_27.slice(1).reduce(
    (row,val,i)=>(row[headers_27[i]]=val,row)
                      ~~~~~~~~~~~~~  
    , {}
);
*/
/*
rows_27, rows_27a 모두 타입체커에 에러가 났다.

이제 라이브러리를 사용해보겠다.
*/
/*-----------------------------------------------------
샘플 라이브러리를 테스트를 위해 lodash를 설치해야한다.
bash 터미널에서 프로젝트 폴더로 이동한 후 (cd /d/VANDEV2WEB/workspace/HTML/typeScript)
npm을 아래와 같이 1개 설치하자

    npm install lodash
    npm install --save-dev @types/lodash

    두 번째 install은 lodash를 타입스크립트에서 사용할 때 필요한 설치작업이다.
    (둘 다 필요하다.)

    npm list 로 확인하면 다음과 같다.

    $ npm list
    typeScript@ D:\VANDEV2WEB\workspace\HTML\typeScript
    ├── @types/lodash@4.17.14
    ├── lodash@4.17.21
    └── typescript@5.5.4
-------------------------------------------------------*/
/*
이제 lodash를 사용하여 위의 오류를 극복해 보자
_.zipObject 함수를 통해서 위의 rows_27와 같은 결과를 만들 수 있다.
*/
import _ from "lodash";
const rows_27b = rawRows_27.slice(1).map(rowStr => {
    return _.zipObject(headers_27, rowStr.split(','));
}); //정상
/*
_.zipObject에 마우스를 올리면 _.Dictionary<String> 타입으로 확인되며, 정상임을 확인할 수 있다.

(method) LoDashStatic.zipObject<string>(props: _.List<_.PropertyName>,values: _.List<string>): 
_.Dictionary<string> (+1 overload)

모든 NBA 팀의 선수 명단을 가지고 있다고 가정해 보자
*/
interface BasketballPlayer_27 {
    name: string;
    team: string;
    salary: number;
}
declare const rosters_27: {[team:string]: BasketballPlayer_27[]};

/*
let allPlayers_27 = [];
    ~~~~~~~~~~~~~
    'allPlayers_27' 변수는 형식을 확인할 수 없는 경우 일부 위치에서 암시적으로 'any[]' 형식입니다.
for(const players of Object.values(rosters_27)){
    allPlayers_27 = allPlayers_27.concat(players);
                    ~~~~~~~~~~~~~
    'allPlayers_27' 변수에는 암시적으로 'any[]' 형식이 포함됩니다.   
}

allPlayers_27을 만들기 위해 concat을 사용할 경우 위와 같이 타입체크 에러가 발생한다.
하지만, Array.prototype.flat과 같이 내장된 함수를 사용하면 아래처럼 정상이다.
*/
const allPlayers_27a = Object.values(rosters_27).flat();//정상 : 타입이 BasketBallPlayer_27[]
/*
flat 메서드는 다차원 배열을 평탄화(flatten)해준다.
 - [][] 형태를 [] 와 같이 해준다.
[1,[2,[3,[4]]]].flat(0); >> [1,[2,[3,[4]]]] 와 같이 0차원까지 평탄 (변화 없음)
[1,[2,[3,[4]]]].flat(1); >> [1,2,[3,[4]]] 와 같이 1차원까지 평탄
[1,[2,[3,[4]]]].flat(2); >> [1,2,3,[4]]와 같이 2차원까지 평탄
[1,[2,[3,[4]]]].flat(Infinity); >> [1,2,3,4]와 같이 끝까지 평탄
*/

/*
allPayers_27a 를 가지고 각 팀별로 연봉 순으로 정렬해서 최고 연봉 선수의 명단을 만든다고 가정해보자
로대시 없는 방법은 다음과 같다. ㅎ마수형 기법을 쓰지 않은 부분은 타입 구문이 필요하다.
*/
const teamToPlayers_27:{[team:string]: BasketballPlayer_27[]} = {};

for(const player of allPlayers_27a){
    const {team} = player;
    teamToPlayers_27[team] = teamToPlayers_27[team] || [];
    teamToPlayers_27[team].push(player)
}

for(const players of Object.values(teamToPlayers_27)){
    players.sort((a,b) => b.salary - a.salary);
}

const bestPaid_27 = Object.values(teamToPlayers_27).map(players => players[0]);
bestPaid_27.sort((playerA, playerB) => playerB.salary - playerA.salary);
console.log(bestPaid_27);
/* 결과는 다음과 같다.
[
    {team:'GSW', salary:10, name:'Stephen Curry'},
    {team:'HOU', salary:9, name:'Chris Paul'},
    {team:'LAL', salary:8, name:'LeBorn James'},
    {team:'OKC', salary:7, name:'Russell Westbrook'},
    {team:'DET', salary:6, name:'Blake Griffin'},
    ...
]
*/
/*
로대시를 사용해서 동일한 작업을 하는 코드를 구현하면 다음과 같다.
*/
const bestPaid_27a = _(allPlayers_27a)
    .groupBy(player => player.team)
    .mapValues(players => _.maxBy(players, p => p.salary)!)
    .values()
    .sortBy(p => -p.salary)
    .value() //타입이 BasketballPlayer_27[]
/*
길이가 절반으로 줄었고, 보기도 깔끔하며, null 아님 단언문을 딱 한번만 사용했다.
(타입 체커는 _.maxBy로 전달된 players 배열이 비어 있지 않은지 알 수 없다.)
또한 로대시와 언더스코어의 개념인 '체인'을 사용했기 때문에,
더 자연스러운 순서로 일련의 연산을 작성할 수 있다. 만약 체인을 사용하지 않는다면 다음 예제처럼
뒤에서부터 연산이 수행된다.

_.c(_.b(_.a(value)))

체인을 사용함녀 다음처럼 연산자의 등장순서와 실행 순서가 동일하게 된다.

_(value).a().b().c().value();

_(v)는 값을 '래핑(wrap)'하고, .value()는 '언래핑(unwrap)'한다.
*/

const salaries = _.map(allPlayers_27a, 'salary'); //타입이 number[]
const teams = _.map(allPlayers_27a, 'team'); //타입이 string[]
const mix = _.map(allPlayers_27a, Math.random() < 0.5 ? 'name' : 'salary'); //타입이 (string | number)[]

/*
라이브러리를 사용하더라도 타입 정보가 잘 유지되는 것은
책에서는 타입스크립트가 자바스크립트 라이브러리의 동작을 정확히 모델링하기 위해서 개발되었기 때문이라고 한다.
*/