"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGift_47 = getGift_47;
function getGift_47(name, gift) {
    const result = {
        name: name,
        gift: gift
    };
    return result;
}
/*
ReturnType 은 함수의 반환값을 리턴하는 내장 함수
    type Func = () => string;
    type Result = ReturnType<Func>; //string
Parameters 는 함수의 매개변수 타입을 배열로 추출
    type Func = (a:number, b:string) => void;
    type Params = Parameters<Func>; //[a: number, b: string]
*/ 
