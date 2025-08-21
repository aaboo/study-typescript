//p30
//아이템5. any 타입 지양하기

//any 타입은 코드 리팩터링 때 버그를 감춥니다.

/*
handleSelectItem 매개변수인 item:any 를 살펴보면
타입이 any 이기 때문에 발생 해야하는 버그가 발생되지 않는다. 
ComponentProps onSelectItem을 (item:number) 또는 (item:string) 과 같이 하더라도
마찬가지로 에러가 발생하지 않는다.
*/

/*
interface ComponentProps {
    onSelectItem: (item:any) => void;
}

function handleSelectItem(item:any){
    selectedId = item.id;
}

let selectedId:number = 0;

function renderSelector(props: ComponentProps){}
renderSelector({onSelectItem:handleSelectItem});

*/

//any 타입을 정정한 코드
interface ComponentProps {
    //onSelectItem: (item:any) => void;
    //onSelectItem: (item:number) => void;
    //onSelectItem: (item:string) => void;
    onSelectItem: (item:{id:number}) => void; //수정
}

function handleSelectItem(item:{id:number}){ //수정
    selectedId = item.id;
}

let selectedId:number = 0;

function renderSelector(props: ComponentProps){}
renderSelector({onSelectItem:handleSelectItem});