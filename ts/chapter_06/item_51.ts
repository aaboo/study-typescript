//p251
//아이템51. 의존성 분리를 위해 미러 타입 사용하기

/**
 * 필수가 아닌 의존성을 분리할 때는 구조적 타이핑을 사용하면 된다.
 * 공개한 라이브러리를 사용하는 자바스크립트 사용자가 @types 의존성을 가지지 않게 해야 한다.
   그리고 웹 개발자가 NodeJS 관련된 의존성을 가지지 않게 해야 한다.
 */

function parseCSV_51(contents:string|Buffer):{[column:string]:string}[] {
    if(typeof contents === 'object'){
        //버퍼인 경우
        return parseCSV_51(contents.toString('utf8'));
    }
    //...
    return [{}];
}

/*
Buffer의 타입 정의는 NodeJS 타업 선언을 설치해서 얻을 수 있다. (설치를 하지 않으면 Buffer에 오류 발생함)

    npm install --save-dev @types/node

    $ npm list
    typeScript@ D:\VANDEV2WEB\workspace\HTML\typeScript
    ├── @types/geojson@7946.0.15
    ├── @types/lodash@4.17.14
    ├── @types/node@22.13.1
    ├── axios@1.7.9
    ├── lodash@4.17.21
    └── typescript@5.5.4
*/
/*
앞에서 작성한 CSV 파싱 라이브러리를 공개하면 타입 선언도 포함하게 된다. 그리고 타입 선언이 @types/node에
의존하기 때문에 @types/node는 devDependencies로 포함해야 한다(아이템45). 그러나 @types/node를
devDependencies로 포함하면 다음 두 그룹의 라이브러리 사용자들에게 문제가 생긴다.

  * @types와 무관한 자바스크립트 개발자
  * NodeJS와 무관한 타입스크립트 웹 개발자

두 그룹의 사용자들은 각자가 사용하지 않는 모듈이 포함되어 있기 때문에 혼란스러울 거다. Buffer는 NodeJS
개발자만 필요하다. 그리고 @types/node는 NodeJS와 타입스크립트를 동시에 사용하는 개발자만 관련된다.

각자가 필요한 모듈만 사용할 수 있도록 구조적 타이핑(아이템4)을 적용할 수 있다. @types/node에 있는
Buffer 선언을 사용하지 않고, 필요한 메서드와 속성만 별도로 작성할 수 있다. 앞선 예제의 경우에는 인코딩
정보를 매개변수로 받는 toString 메서드를 가지는 인터페이스를 별도로 만들어 사용하면 된다.
*/
interface CsvBuffer_51{
    toString(encodeing:string):string;
}
function parseCSV_51a(contents:string|CsvBuffer_51):{[column:string]:string}[]{
    //...
    const result:{[column:string]:string}[] = [];
    const body = contents.toString("utf-8").split("\n");
    const header = body.shift()||""; //0번째 배열 추출하고, 배열에서 삭제
    const headerList = header.split(",");
    body.map((item,index)=>{
        const list = item.split(",");
        const row:{[column:string]:string} = {};
        list.map((item,index)=>{
            row[headerList[index]] = item;
        })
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
