"use strict";
//p251
//아이템51. 의존성 분리를 위해 미러 타입 사용하기
/**
 * 필수가 아닌 의존성을 분리할 때는 구조적 타이핑을 사용하면 된다.
 * 공개한 라이브러리를 사용하는 자바스크립트 사용자가 @types 의존성을 가지지 않게 해야 한다.
   그리고 웹 개발자가 NodeJS 관련된 의존성을 가지지 않게 해야 한다.
 */
function parseCSV_51(contents) {
    if (typeof contents === 'object') {
        //버퍼인 경우
        return parseCSV_51(contents.toString('utf8'));
    }
    //...
    return [{}];
}
function parseCSV_51a(contents) {
    //...
    const result = [];
    const body = contents.toString("utf-8").split("\n");
    const header = body.shift() || ""; //0번째 배열 추출하고, 배열에서 삭제
    const headerList = header.split(",");
    body.map((item, index) => {
        const list = item.split(",");
        const row = {};
        list.map((item, index) => {
            row[headerList[index]] = item;
        });
        result.push(row);
    });
    return result;
}
/*
CsvBuffer_51은 Buffer 인터페이스보다 훨씬 짧으면서도 실제로 필요한 부분만을 떼어 내어 명시했다. 또한
해당 타입이 Buffer와 호환되기 때문에 NodeJS 프로젝트에서는 실제 Buffer 인스턴스로 parseCSV_51a를 호출하는
것이 가능하다.
*/
parseCSV_51a(Buffer.from("column1,column2\nval1,val2", "utf-8").toString()); //정상
/*
만약 작성중인 라이브러리가 의존하는 라이브러리의 구현과 무관하게 타입에만 의존한다면, 필요한 선언부만
추출하여 작성 중인 라이브러리에 넣는 것(미러링, mirroring)을 고려해 보는 것도 좋다. NodeJS 기반
타입스크립트 사욘자에게는 변화가 없지만, 웹 기반이나 자바스크립트 등 다른 모든 사용자에게는 더 나은 사양을
제공할 수 있다.

다른 라이브러리의 타입이 아닌 구현에 의존하는 경우에도 동일한 기법을 적요할 수 있고 타입 의존성을 피할 수
있다. 그러나 프로젝트의 의존성이 다양해지고 필수 의존성이 추가됨에 따라 미러링 기법을 적용하기가
어려워진다. 다른 라이브러리의 타입 선언의 대붐분을 추출해야 한다면, 차라리 명시적으로 @types 의존성을
추가하는게 낫다.

미러링 기법은 유닛 테스트와 상용 시그템간의 의존성을 분리하는 데도 유용하다. 자세한 내용은 아이템4의
getAuthors 예제를 참고하길 바란다.
*/
