// =====================================================
// 홈 여백: 시의 단어가 네모 칸(엠보싱)으로 하나씩 두두두두 나타남
// → 모두 나타나면 헤더 아래 띠(.poem-marquee)가 나타나서 흐르기 시작
//
// 단어 위치 바꾸는 법 (아래 WORDS 목록)
//   [ 칸 번호(가로), 세로 위치, "글자" ]
//   - 칸 번호: 0 = 맨 왼쪽 칸, 1 = 그 오른쪽 칸 ... 5 = 맨 오른쪽 칸 (소수점이면 살짝 비켜 놓음)
//   - 세로 위치: 숫자가 클수록 아래 (참고 이미지의 위치를 그대로 옮긴 값)
//   - 나타나는 순서 = 목록 순서
// =====================================================
(() => {
  const WORDS = [
    [0, 63, "눈 내리는 날,"], [1, 63, "수요일,"], [2, 63, "이십오 년"], [3, 63, "동안의"],
    [1, 193, "서스펜스"],
    [3, 258, "시간은"], [4, 258, "시간이고"],
    [0, 393, "일기는"], [1, 393, "일기이며"], [2, 393, "정박된"], [3, 393, "시간,"],
    [3, 483, "그것을"],
    [4, 555, "발산,"],
    [5, 607, "발산하기"],
    [1, 740, "창문이"], [2, 740, "희어지는"], [3, 740, "순간을"], [4, 740, "목도하기"],
    [1, 857, "당신이"], [2.05, 857, "당신사랑을"], [4.08, 857, "숨기는"], [5.08, 857, "이유를"],
    [3.08, 963, "이해하고"], [4.08, 963, "싶다"],
    [0, 1085, "focus"], [2, 1085, "journal"], [3, 1085, "poem"], [4.08, 1085, "error"],
    [4.08, 1168, "and"]
  ];

  const STEP = 110;      // 칸이 하나씩 나타나는 간격 (ms, 작을수록 빠르게 두두두두)
  const POP = 380;       // 칸 하나가 나타나는 데 걸리는 시간 (ms, style.css와 같게)
  const TOP = 63;        // 첫 줄의 세로 위치 (이 값이 맨 위가 됨)

  const box = document.querySelector(".poem-blocks");
  const marquee = document.querySelector(".poem-marquee");
  if (!box) return;

  WORDS.forEach(([col, y, word], i) => {
    const block = document.createElement("span");
    block.className = "poem-block";
    block.textContent = word;
    block.style.setProperty("--c", col);
    block.style.setProperty("--y", y - TOP);
    block.style.animationDelay = `${i * STEP}ms`;
    box.appendChild(block);
  });

  // 마지막 칸까지 다 나타나면 띠를 켬
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const total = reduce ? 0 : (WORDS.length - 1) * STEP + POP + 250;

  setTimeout(() => {
    if (marquee) marquee.classList.add("is-on");
  }, total);
})();
