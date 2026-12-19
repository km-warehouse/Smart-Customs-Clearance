"use strict";

const pages = ["home", "guide", "declaration", "tracking"];

function showPage(name) {
  if (!pages.includes(name)) return;
  document.querySelectorAll(".page").forEach((page) => {
    const active = page.id === `page-${name}`;
    page.classList.toggle("active", active);
    page.hidden = !active;
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.dataset.page === name;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  history.replaceState(null, "", `#${name}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});
document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});
const initialPage = location.hash.slice(1);
if (pages.includes(initialPage)) showPage(initialPage);

let declarantType = "individual";
let informationConfirmed = false;
document.querySelectorAll(".type-option").forEach((button) => {
  button.addEventListener("click", () => {
    declarantType = button.dataset.type;
    document.querySelectorAll(".type-option").forEach((option) => {
      const selected = option === button;
      option.classList.toggle("selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    const customsId = document.querySelector("#customs-id");
    customsId.required = declarantType === "individual";
    customsId.disabled = declarantType === "business";
    customsId.placeholder = declarantType === "individual" ? "P로 시작하는 13자리 번호" : "사업자 신고에는 필요하지 않습니다";
    document.querySelector("#customs-label").textContent = declarantType === "individual" ? "개인 신고 시 필요" : "사업자 신고 시 생략";
  });
});

const hsRules = [
  { words: ["t-shirt", "t shirt", "셔츠", "의류", "옷", "cotton shirt"], code: "6109.10", label: "면제 티셔츠·싱글릿 (예시)" },
  { words: ["water bottle", "물병", "보온병", "텀블러", "stainless steel bottle"], code: "7323.93", label: "스테인리스강 식탁·주방용품 (예시)" },
  { words: ["headphone", "earphone", "이어폰", "헤드폰"], code: "8518.30", label: "헤드폰·이어폰 (예시)" },
  { words: ["book", "책", "printed book"], code: "4901.99", label: "인쇄 서적 (예시)" },
  { words: ["toy", "장난감", "doll"], code: "9503.00", label: "완구 (예시)" },
  { words: ["cosmetic", "화장품", "skin care", "스킨케어"], code: "3304.99", label: "미용·화장품류 (예시)" },
  { words: ["laptop", "노트북", "computer", "컴퓨터"], code: "8471.30", label: "휴대용 자동자료처리기계 (예시)" },
  { words: ["shoe", "shoes", "신발", "sneaker", "운동화"], code: "6404.11", label: "운동화·스포츠 신발 (예시)" }
];

document.querySelector("#description").addEventListener("input", (event) => {
  const description = event.target.value.trim().toLowerCase();
  const match = hsRules.find((rule) => rule.words.some((word) => description.includes(word)));
  const result = document.querySelector("#hs-result");
  if (!description) {
    result.innerHTML = '<span class="hs-placeholder-icon" aria-hidden="true">⌕</span><span><b>HS 코드 참고 검색</b><small>물품 설명을 입력하면 분류 참고 정보를 표시합니다.</small></span><span class="hs-tag">참고용</span>';
    return;
  }
  const code = match ? match.code : "전문가 확인 필요";
  const label = match ? match.label : "해당 키워드의 참고 분류를 찾지 못했습니다.";
  result.innerHTML = `<span class="hs-placeholder-icon" aria-hidden="true">⌕</span><span><b>HS 코드 후보 · ${code}</b><small>${label} — 설명 기반 참고 결과</small></span><span class="hs-tag">참고용</span>`;
});

document.querySelector("#declaration-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#submit-status");
  if (!form.reportValidity()) return;
  informationConfirmed = true;
  status.textContent = "신고 정보가 확인되었습니다. 안내 방법을 선택하고 완료를 눌러 주세요. (데모에서는 실제 관세사 전달이 되지 않습니다.)";
  updateFinishButton();
});

function updateFinishButton() {
  const selectedChannel = document.querySelector('input[name="channel"]:checked');
  document.querySelector("#finish-button").hidden = !informationConfirmed || !selectedChannel;
}

document.querySelectorAll('input[name="channel"]').forEach((checkbox) => {
  checkbox.addEventListener("change", updateFinishButton);
});
document.querySelector("#declaration-form").addEventListener("input", (event) => {
  if (event.target.name === "channel") return;
  informationConfirmed = false;
  document.querySelector("#finish-button").hidden = true;
  document.querySelector("#finish-button").disabled = false;
  document.querySelector("#submit-status").textContent = "";
});
document.querySelector("#declaration-form").addEventListener("change", (event) => {
  if (event.target.name !== "channel") {
    informationConfirmed = false;
    document.querySelector("#finish-button").hidden = true;
    document.querySelector("#finish-button").disabled = false;
    document.querySelector("#submit-status").textContent = "";
  }
});
document.querySelector("#finish-button").addEventListener("click", () => {
  document.querySelector("#submit-status").textContent = "데모 신고 절차가 완료되었습니다. 실제 세관 신고 또는 관세사 전달은 이루어지지 않았습니다.";
  document.querySelector("#finish-button").disabled = true;
});

const trackButton = document.querySelector("#track-button");
trackButton.addEventListener("click", () => {
  const carrier = document.querySelector("#carrier").value;
  const number = document.querySelector("#tracking-number").value.trim();
  const result = document.querySelector("#tracking-result");
  if (!carrier) {
    document.querySelector("#carrier").focus();
    return;
  }
  if (!number) {
    document.querySelector("#tracking-number").focus();
    return;
  }

  const stage = Math.abs([...number].reduce((sum, character) => sum + character.charCodeAt(0), 0)) % 5;
  const names = ["반입", "보세", "통관", "관세", "배송"];
  document.querySelector("#result-carrier").textContent = carrier;
  document.querySelector("#result-number").textContent = number;
  document.querySelector("#result-stage").textContent = `${names[stage]} (데모)`;
  document.querySelectorAll("#progress-track li").forEach((item, index) => {
    item.classList.toggle("done", index < stage);
    item.classList.toggle("current", index === stage);
  });
  document.querySelector("#result-message").textContent = `예시 진행 상황: 현재 "${names[stage]}" 단계로 표시했습니다. 실제 배송사 정보를 조회한 결과가 아닙니다.`;
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
