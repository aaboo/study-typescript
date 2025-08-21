//p195
//아이템36. 해당 분야의 용어로 타입 이름 짓기

/**
 * 가독성을 높이고, 추상화 수준을 올리기 위해서 해당 분야의 용어를 사용해야 한다.
 * 같은 의미에 다른 이름을 붙이면 안된다. 특별한 의미가 있을 때만 용어를 구분해야 한다.
 */

/*
    컴퓨터 과학에서 어려운 일은 단 두 가지뿐이다. 캐시 무효화와 이름 짓기.
    - 필 칼튼(Phil Karlton)
*/
/*
이름 짓기 역시 타입설계에서 중요한 부분이다.
잘못 선택한 타입이름은 코드의 의도를 왜곡하고 잘못된 개념을 심어주게 된다.

동물들의 데이터베이스를 위한 인터페이스를 만들었다.
*/
interface Animal_36 {
    name: string;
    endangered: boolean;
    habitat: string;
}
const leopard:Animal_36 = {
    name: 'Snow Leopard',
    endangered: false,
    habitat: 'tundra'
}
/*
이 코드에는 4가지 문제가 있다.
  * name은 매우 일반적인 용어이다. 동물의 학명인지 일반적인 명칭인지 알 수 없다.
  * endangered 속성이 멸종위기를 표현하기 위해 boolean 타입을 사용한 것이 이상하다. 
    이미 멸종된 동물을 true로 해야하는지 판단할 수 없다. 
    endangered 속성의 의도를 '멸종위기 또는 멸종'으로 생각한 것일지도 모른다.
  * 서식지를 나타내는 habitat 속성은 너무 범위가 넓은 string 타입(아이템33)일 뿐만 아니라
    서식지라는 뜻 자체도 불분명하기 때문에 다른 속성들보다도 훨씬 모호하다.
  * 객체의 변수명이 leopard이지만, name 석성의 값은 'Snow Leopard'이다.
    객체의 이름과 속성의 name이 다른 의도로 사용된 것인지 불분명하다.
*/
/*
이 예제의 문제를 해결하려면, 속성에 대한 정보가 모호하기 때문에 해당 속성을 작성한 사람을 찾아서
의도를 물어봐야 한다. 그러나 해당 속성을 작성한 사람은 아마도 회사에 이미 없거나 코드를 기억하지 
못할 것이다. 또는 속성을 작성한 사람을 찾기 위해 기록을 뒤졌을 때, 작성한 사람이 바로 본인이라는
것을 알게 되는 최악의 상황이 펼쳐질 수도 있다.

반면, 다음 코드의 타입선언은 의미가 분명하다.
*/
interface Animal_36a {
    commonName: string;
    genus: string;
    species: string;
    status: ConservationStatus_36;
    climates: KoppenClimate_36[];
}
type ConservationStatus_36 = 'EX'|'EW'|'CR'|'EN'|'VU'|'NT'|'LC';
type KoppenClimate_36 = |
    'Af'|'Am'|'As'|'Aw'|
    'BSh'|'BSk'|'BWh'|'BWk'|
    'Cfa'|'Cfb'|'Cfc'|'Csa'|'Csc'|'Cwa'|'Cwb'|'Cwc'|
    'Dfa'|'Dfb'|'Dfc'|'Dfd'|
    'Dsa'|'Dsb'|'Dsc'|'Dwa'|'Dwb'|'Dwc'|'Dwd'|
    'EF'|'ET';
const snowLeopard_36:Animal_36a = {
    commonName: 'Snow Leopard',
    genus: 'Panthera',
    species: 'Uncia',
    status: 'VU',               //취약종(vulnerable)
    climates: ['ET','EF','Dfd'] //고산대(alpine) 또는 아고산대(subalpine)
}
/*
이 코드는 다음 3가지 개선했다.
  * name은 commonName, genus, species 등 더 구체적인 용어로 대체했다.
  * endangered는 동물 보호 등급에 대한 IUCN의 표준 분류 체계인 ConservationStatus 타입의
    status로 변경했다.
  * habitat은 기후를 뜻하는 climates로 변경되었으며, 쾨펜 기후 분류(Koppen climate classification)를
    사용한다.
*/
/*
이번 예제는 데이터를 훨씬 명확하게 표현하고 있다. 그리고 정보를 찾기 위해 사람의 의존할 필요가 없다.
쾨팬 기후 불류 체계를 공부하거나 동물 보호 상태의 구체적 의미를 파악하려면, 온라인에서 무수히 많은
정보를 찾을 수 있을 것이다.

코드로 표현하고자 하는 모든 분야에는 주제를 설명하기 위한 전문 용어들이 있다. 자체적으로 용어를 만들어
내려고 하지 말고, 해당 분야에 이미 존재하는 용어를 사용해야 한다. 이런 용어들은 수 년, 수십 년, 수 세기에
걸쳐 다듬어져 왔으며 현장에서 실제로 사용되고 있을 것이다. 이런 용어들을 사용하면 사용자와 소통이 유리하며
타입의 명확성을 올릴 수 있다.

전문 분야의 용어는 정확하게 사용해야 한다. 특정 용어를 다른 의미로 잘못 쓰게 되면, 직접 만들어 낸 용어보다
더 혼란을 주게 된다. 타입, 속성, 변수에 이름을 붙일 때 명심해야 할 세 가지 규칙이 있다.
*/
/**
 * 동일한 의미를 나타낼 때는 같은 용어를 사용해야 한다. 글을 쓸 때나 말을 할 때, 같은 단어를 반복해서
   사용하면 지루할 수 있기 때문에 동의어(의미가 같지만 다른 단어)를 사용한다. 동의어를 사용하면 글을
   읽을 때는 좋을 수 있지만, 코드에서는 좋지 않다. 정말로 의미적으로 구분이 되어야 하는 경우에만 다른
   용어를 사용해야 한다.
 * data, info, thing, item, object, entity 같은 모호하고 의미 없는 이름은 피해야 한다. 만약 entity라는
   용어가 해당 분야에서 특별한 의미를 가진다면 괜찮다. 그러나 귀찮다고 무심고 의미 없는 이름을 붙여서는
   안된다.
 * 이름을 지을 때는 포함된 내용이나 계산 방식이 아니라 데이터 자체가 무엇인지를 고려해야 한다. 예를들어,
   INodeList보다 Directory가 더 의미있는 이름이다. Directory는 구현의 측면이 아니라 개념적인 측면에서
   폴더를 생각하게 한다. 좋은 이름은 추상화의 수준을 높이고 의도치 않은 충돌의 위험성을 줄여준다.
 * 
 */