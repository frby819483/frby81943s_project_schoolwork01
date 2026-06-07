const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("active");
  });
}, { threshold: 0.25 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const timelineItems = document.querySelectorAll(".timeline-item");

if (timelineItems.length) {
  if ("IntersectionObserver" in window) {
    const timelineItemObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    }, { threshold: 0.38, rootMargin: "-12% 0px -12% 0px" });

    timelineItems.forEach((item) => timelineItemObserver.observe(item));
  } else {
    timelineItems.forEach((item) => item.classList.add("show"));
  }
}

const conceptNotes = {
  cp: "CP는 콘텐츠와 서비스를 제공해 트래픽을 발생시키는 주체이다. 다만 트래픽이 많다는 사실만으로 비용 부담 구조가 곧바로 결정되는 것은 아니므로, 연결 방식과 기존 비용 부담을 함께 보아야 한다.",
  isp: "ISP는 이용자를 인터넷에 접속시키는 망 사업자이다. 이용자는 이미 ISP에 통신요금을 내고 있으므로, CP에게 별도 비용을 요구할 때 이용자에게 부담이 다시 전가되는지 따져볼 필요가 있다.",
  peering: "피어링은 네트워크끼리 직접 트래픽을 교환하는 방식이다. 이 개념은 인터넷 연결이 단순한 일방향 비용 청구 구조가 아니라는 점을 보여준다.",
  transit: "트랜짓은 더 넓은 인터넷으로 나가기 위해 다른 네트워크의 경로를 구매하는 방식이다. 망 비용 논쟁을 볼 때 국제망·상위망 이용 비용이 어떻게 정산되는지도 함께 고려해야 한다.",
  cdn: "CDN과 캐시서버는 콘텐츠를 이용자 가까이에 저장해 전송 부담과 지연을 줄이는 장치이다. 넷플릭스 Open Connect 같은 사례는 CP도 비용 절감 인프라를 제공할 수 있음을 보여준다."
};

const conceptNote = document.getElementById("conceptNote");

document.querySelectorAll(".concept-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".concept-card").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    const key = card.dataset.concept;
    conceptNote.innerHTML = `<strong>${card.querySelector("strong").textContent}가 왜 중요한가?</strong><p>${conceptNotes[key]}</p>`;
  });
});

const stakeholders = {
  domesticISP: {
    name: "국내 ISP",
    image: "assets/character-domestic-isp.png",
    speech: "국내 ISP는 대형 글로벌 CP가 막대한 트래픽을 발생시키는 만큼, 망 유지와 증설에 필요한 비용도 일정 부분 분담해야 한다고 주장한다. 특히 국내 CP는 이미 망 이용대가를 부담하고 있으며 해외 CP가 비용 부담에서 벗어난다면 형평성 문제가 발생한다고 본다. 이들의 입장에서 망 사용료는 통신사의 추가 이익을 위한 요구가 아닌, 급증하는 트래픽을 감당하기 위한 공정한 비용 분담의 문제이다. 다만 이 주장이 설득력을 얻기 위해서는 실제 망 투자 비용과 비용 산정 기준이 더 투명하게 제시될 필요가 있다."
  },
  globalCP: {
    name: "글로벌 CP",
    image: "assets/character-global-cp.png",
    speech: "글로벌 CP는 이용자가 이미 통신사에 인터넷 접속 요금을 지불하고 있기에, 콘텐츠 제공자에게 다시 망 사용료를 요구하는 것은 이중과금으로 이어질 수 있다고 보며, 넷플릭스의 Open Connect나 CDN, 캐시서버처럼 트래픽 부담을 줄이기 위한 기술적 노력을 하고 있다는 점도 강조한다. 글로벌 CP의 입장에서 문제는 단순히 돈을 내기 싫다는 것이 아닌, 법으로 비용 부담을 강제하는 순간 인터넷의 개방성과 서비스 품질이 흔들릴 수 있다는 점이다. 결국 이들은 망 사용료 강제가 이용자에게 돌아갈 부작용을 우려한다."
  },
  ustr: {
    name: "미국 USTR",
    image: "assets/character-ustr.png",
    speech: "미국 USTR은 한국의 망 사용료 법제화가 미국 콘텐츠 기업에 추가 부담을 주는 규제로 작용할 수 있다고 본다. 해당 문제를 단순한 한국 통신사와 해외 CP의 비용 다툼이 아닌, 미국 기업이 한국 시장에서 불리해질 수 있는 통상 문제로 바라보는 것이다. 특히 한국의 일부 ISP가 콘텐츠 사업과도 연결되어 있다는 점은 미국 측에서 경쟁 조건의 불공정성으로 해석될 여지가 있다. 따라서 USTR의 시선에서 망 사용료 논쟁은 국내 통신망 비용 문제가 아니라, 디지털 무역과 시장 접근성의 문제이기도 하다."
  },
  government: {
    name: "정부·정책",
    image: "assets/character-government.png",
    speech: "정부와 국회는 국내 통신망 투자 부담, 국내외 CP 간 형평성, 한미 통상 갈등, 이용자 보호라는 여러 기준을 동시에 고려해야 하는 위치에 있다. 문제는 어느 한쪽의 주장만 반영할 경우 부작용이 발생할 수 있다는 점이다. ISP의 주장만 반영하면 이용자 부담 전가와 망 중립성 훼손 우려가 커질 수 있고, CP의 주장만 반영하면 망 투자 비용 분담 문제가 남을 수 있다. 따라서 정책 주체는 망 사용료를 단순히 강제할 것이 아니라 비용 산정 기준 공개와 이용자 보호 장치를 먼저 마련해야 한다."
  },
  smallCP: {
    name: "중소 CP",
    image: "assets/character-small-cp.png",
    speech: "중소 CP는 이 논쟁에서 상대적으로 잘 드러나지 않지만, 실제로는 가장 취약한 주체 중 하나이다. 대형 글로벌 플랫폼은 추가 비용이 생기더라도 구독료 인상이나 광고 수익으로 이를 흡수할 여지가 있지만, 중소 CP는 같은 방식으로 대응하기 어렵다. 트래픽 규모에 따라 높은 비용이 부과된다면 새로운 서비스가 시장에 진입하거나 성장하기 어려워질 수 있다. 결국 망 사용료 논쟁은 대형 CP와 ISP의 싸움처럼 보일 수 있지만, 장기적으로는 인터넷 생태계의 다양성과 혁신 가능성에도 영향을 주는 요인인 것이다."
  },
  user: {
    name: "이용자",
    image: "assets/character-user.png",
    speech: "이용자는 망 사용료 논쟁의 중심에 잘 등장하지 않지만, 결과적으로 가장 직접적인 영향을 받을 수 있는 주체이다. 통신사와 CP가 서로 비용 부담을 미루는 동안에 그 비용은 구독료 인상, 광고 증가, 화질 저하, 서비스 축소라는 형태로 이용자에게 돌아올 수 있다. 특히 트위치 사례처럼 특정 플랫폼이 한국 서비스를 줄이거나 철수할 경우에 피해는 기업이 아니라 그 서비스를 이용하던 사람들과 창작자에게 남는다. 따라서 망 이용대가 문제는 기업 간 비용 분쟁이 아니라, 이용자의 콘텐츠 접근성과 선택권을 보호하는 문제로도 보아야 한다."
  }
};

const modal = document.getElementById("stakeholderModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalSpeech = document.getElementById("modalSpeech");

document.querySelectorAll(".profile-card").forEach((card) => {
  card.addEventListener("click", () => {
    const data = stakeholders[card.dataset.id];
    modalImage.src = data.image;
    modalImage.alt = data.name;
    modalName.textContent = data.name;
    modalSpeech.textContent = data.speech;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

document.querySelectorAll("[data-close='modal']").forEach((target) => {
  target.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
});

const frames = {
  freeRide: {
    title: "망 무임승차",
    desc: "해외 CP가 정당한 비용을 내지 않고 국내 망을 이용한다는 인상을 주는 표현이다.",
    tag: "국내 ISP 쪽에 유리한 프레임"
  },
  doubleCharge: {
    title: "이중과금",
    desc: "이용자가 이미 통신요금을 냈는데 CP에게도 추가 비용을 요구한다는 인상을 주는 표현이다.",
    tag: "글로벌 CP·이용자 보호 쪽에 유리한 프레임"
  },
  tradeBarrier: {
    title: "무역장벽",
    desc: "한국의 망 사용료 논의가 미국 기업의 시장 접근을 제한하는 규제로 보이게 하는 표현이다.",
    tag: "미국 정부·해외 CP 쪽에 유리한 프레임"
  },
  fairShare: {
    title: "공정한 비용 분담",
    desc: "트래픽을 많이 발생시키는 대형 CP도 망 유지 비용을 나누어야 한다는 인상을 주는 표현이다.",
    tag: "입법 찬성·친 ISP 쪽에 유리한 프레임"
  }
};

const frameResult = document.getElementById("frameResult");

function renderFrame(key) {
  const data = frames[key];
  frameResult.innerHTML = `<h3>${data.title}</h3><p>${data.desc}</p><span class="frame-tag">${data.tag}</span>`;
}

renderFrame("freeRide");

document.querySelectorAll(".frame-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".frame-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderFrame(button.dataset.frame);
  });
});


const impactData = {
  price: {
    title: "요금 인상",
    icon: "₩",
    desc: "CP가 추가 망 이용대가를 부담하게 될 경우, 그 비용은 콘텐츠 구독료 인상이나 광고 확대의 형태로 이용자에게 전가될 수 있다. 이용자는 이미 인터넷 접속을 위해 통신요금을 내고 있는 상황에서, 콘텐츠 이용료까지 함께 오른다면 사실상 같은 데이터 이용을 두고 두 방향에서 부담을 지게 되는 셈이다. 이 경우 망 사용료 논쟁은 기업 간 비용 조정 문제에서 이용자 지갑에 직접 영향을 주는 소비자 권익 문제로 바뀔 수 있다."
  },
  quality: {
    title: "화질 저하",
    icon: "HD",
    desc: "CP가 비용 부담을 줄이기 위해 고화질 전송을 제한하거나 국내 서버 투자를 줄일 가능성도 존재한다. 이용자 입장에서는 같은 서비스를 이용하면서도 더 낮은 화질, 더 느린 접속 속도, 더 불안정한 스트리밍 환경을 경험하게 될 수 있으며, 망 사용료 논쟁이 단순히 “누가 돈을 낼 것인가”의 문제가 아닌 이유가 여기에 있다. 비용 구조가 잘못 설계되면, 그 결과는 통신망의 품질 문제가 아니라 콘텐츠 이용 경험의 질 저하로 나타날 수 있는 것이다."
  },
  service: {
    title: "서비스 축소",
    icon: "－",
    desc: "플랫폼 사업자가 특정 국가의 망 이용 비용을 과도한 부담으로 판단하면, 일부 기능을 제한하거나 서비스를 축소할 수 있다. 트위치의 한국 철수 사례는 이러한 가능성이 단순한 가정에 그치지 않는다는 점을 보여준다. 서비스가 축소되면 이용자는 콘텐츠 선택권을 잃고, 창작자는 활동 공간을 잃는다. 결국 망 사용료 논쟁의 피해는 대형 기업의 손익계산서 안에서 끝나지 않고, 실제 플랫폼 생태계 전체로 번질 수 있다."
  },
  barrier: {
    title: "중소 CP 진입장벽",
    icon: "🛡",
    desc: "대형 CP는 추가 비용을 구독료 인상이나 광고 수익으로 흡수할 수 있지만 중소 CP는 그럴 여력이 부족하다. 만약 망 이용대가 부담이 커진다면 새로운 플랫폼이나 창작 서비스가 시장에 진입하기 어려워질 수 있다. 이는 인터넷 생태계를 대형 플랫폼 중심으로 더 굳히는 결과를 낳을 수 있으며, 종국에 공정한 비용 분담을 내세운 제도가 오히려 경쟁을 약화시키고 이용자의 선택지를 줄이는 방향으로 작동할 위험도 있다."
  }
};

const impactDetail = document.getElementById("impactDetail");
const impactTabs = document.querySelectorAll(".impact-tab");
const effectChips = document.querySelectorAll(".effect-chip");

function renderImpact(key) {
  const data = impactData[key];
  if (!impactDetail || !data) return;
  impactDetail.innerHTML = `
    <div class="impact-detail-icon">${data.icon}</div>
    <div class="impact-detail-text">
      <strong>${data.title}</strong>
      <p>${data.desc}</p>
    </div>
    <div class="impact-detail-arrow">›</div>
  `;

  impactTabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.effect === key));
  effectChips.forEach((btn) => btn.classList.toggle("active", btn.dataset.effect === key));
}

impactTabs.forEach((button) => {
  button.addEventListener("click", () => renderImpact(button.dataset.effect));
});

effectChips.forEach((button) => {
  button.addEventListener("click", () => renderImpact(button.dataset.effect));
});

if (impactDetail) {
  renderImpact("price");
}
