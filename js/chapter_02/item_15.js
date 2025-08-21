"use strict";
//p84
//아이템 15. 동적 데이터에 인덱스 시그니처 사용하기
/**
 * 런타임 때까지 객체의 속성을 알 수 없을 경우에만(예를 들어 CSV파일에서
    로드하는 경우) 인덱스 시그니처를 사용한다.
 * 안전한 접근을 위해 인덱스 시그니처의 값 타입에 undefined를 추가하는
    것을 고려한다.
 * 가능하면 interface, Record, 매핑된 타입 같은 인덱스 시그니처보다 정확한
    타입을 사용하는 것이 좋다.
*/
//javascript의 장점 중 하나는 객체를 생성하는 문법이 간단하다는 것이다.
const rocket_15 = {
    name: 'Falcon 9',
    variant: 'Block 5',
    thrust: '7,607 kN'
};
const rocket_15_1 = {
    name: 'Falcon 9',
    variant: 'v1.0',
    thrust: '4,940 kN'
}; //정상
const falconHeavy = {
    name: 'Falcon Heavy',
    variant: 'v1',
    thrust_kN: 15200
};
//인덱스 시그니처는 동적 데이터를 표현할 때 사용한다.
//예를 들어 CSV 파일처럼 헤더 행(row)에 열(column) 이름이 있고,
//데이터 행을 열 이름과 값으로 매핑하는 객체로 나타내고 싶은 경우처럼 말이다.
function parseCSV(input) {
    const lines = input.split('\n');
    const [header, ...rows] = lines;
    const headerColumns = header.split(',');
    return rows.map(rowStr => {
        const row = {};
        rowStr.split(',').forEach((cell, i) => {
            row[headerColumns[i]] = cell;
        });
        return row;
    });
}
const products = parseCSV(csvData);
//물론 선언해 둔 열들이 런타임에 실제로 일치한다는 보장은 없다.
//이 부분이 걱정된다면 값 타입에 undefined를 추가할 수 있다.
function safeParseCSV(input) {
    return parseCSV(input);
}
//이제 모든 열의 undefined 여부를 체크해야 한다.
const rows = parseCSV(csvData);
const prices = {};
for (const row of rows) {
    prices[row.productId] = Number(row.price);
}
//undefined가 추가되었기에 체크 조건을 한 번 더해야 하는 번거루움은 발생한다.
const safeRows = safeParseCSV(csvData);
/*
Type ABC15 = {
    a: number;
    b: string;
    c: number;
}
*/ 
