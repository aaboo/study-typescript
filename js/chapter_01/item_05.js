"use strict";
//p30
//아이템5. any 타입 지양하기
function handleSelectItem(item) {
    selectedId = item.id;
}
let selectedId = 0;
function renderSelector(props) { }
renderSelector({ onSelectItem: handleSelectItem });
