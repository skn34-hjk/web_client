/*
    ID로 태그찾기
        - 1개의 태그객체 또는 null 반환
*/
const test1 = () => {
    const li1 = document.getElementById('li1'); // id가 li1인 요소 찾기
    console.log(li1);  // 요소 객체
    console.dir(li1);  // 요소의 속성 구조

    console.log(li1.innerText);  // 요소의 테스트 내용

    // 존재하지 않는 Id인 경우
    const notExist = document.getElementById('aeegeggbgbe');
    console.log(notExist);
};

/*
    태그명으로 찾기
        - 검색된 모든 태그를 배열로 변환
        - 해당 태그가 존재하지 않으면 빈 배열이 반환
*/
const test2 = () => {
    const lis = document.getElementsByTagName('li1');
    console.log(lis);  // li 목록 조회

    for (let tag of lis) {
        console.log(tag.innerText);  // li의 텍스트 출력
        tag.style.backgroundColor = 'hotpink';  // 배경색
        tag.style.color = 'white';  // 글씨색
    }
    const brs = document.getElementsByTagName('br');
    console.log(brs);
};

/*
    name 속성으로 찾기 : getElementsByName
        -input[name]
*/
const test6 = () => {
    const hobbies = document.getElementsByName('hobby');
    console.log(hobbies);

    let hobbyChecked = '';
    hobbies.forEach((tag) => {
        console.log(tag.checked);
        if (tag.checked) {
            hobbyChecked += tag.value + ' '
        }
    });
    alert(`[${hobbyChecked.trim()}]를 선택하셨습니다.`);
}

const test7 = () => {
    const hobbyAll = document.querySelector("#all");

    const hobbies = document.getElementsByName('hobby');
    hobbies.forEach((tag) => {
        tag.checked = hobbyAll.checked;
    });
};

const test8 = () => {
    const user_name = document.querySelector("#name");
    alert(user_name.value);
};

const test9 = () => {
    const score = document.querySelector("#score");
    const display_score = document.querySelector('#display-score');

    display_score.innerHTML = score.value;
};