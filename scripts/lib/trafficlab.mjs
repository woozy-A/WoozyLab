import { escapeHTML as e, relativeURL } from './layout.mjs';

// 로컬 연구 프로젝트는 출시 앱 목록과 공개 웹 도구 목록에서 분리합니다.
export function researchCard(project, route, locale) {
  const english = locale === 'en';
  const url = target => e(relativeURL(route, target));
  return `<section id="research" class="web-labs-section" aria-labelledby="research-title">
    <div class="section-heading section-heading-row"><h2 id="research-title">Research</h2><p>${english ? 'Projects in development' : '개발 중인 연구 프로젝트'}</p></div>
    <a class="web-lab-card" href="${url(project.route)}"${english ? ' hreflang="ko"' : ''}>
      <img src="${url(project.image)}" width="624" height="400" alt="${e(english ? project.altEN : project.alt)}" loading="lazy">
      <div><p class="eyebrow">COMPUTER VISION</p><h3>${e(project.name)}</h3><p>${e(english ? project.descriptionEN : project.description)}</p><span class="text-link">${english ? 'Read about the project in Korean' : '연구 소개 보기'} →</span></div>
    </a>
  </section>`;
}

export function trafficLabPage(project) {
  const route = project.route;
  return `<section class="product-hero" aria-labelledby="project-title">
      <div>
        <p class="eyebrow">도로 영상 분석 연구 · 개발 중</p>
        <h1 id="project-title">${e(project.name)}</h1>
        <p class="intro">차량이 기준선을 어느 쪽으로 넘었을까요? 도로 영상을 내 컴퓨터에서 분석해 원하는 차로의 통행량을 방향별로 확인하는 연구 프로젝트입니다.</p>
        <div class="action-links">
          <a class="button primary" href="#research">연구 내용 <span aria-hidden="true">↓</span></a>
          <a href="#its">공공 영상 활용 계획</a>
        </div>
      </div>
      <div>
        <img src="${e(relativeURL(route,project.image))}" width="624" height="400" alt="${e(project.alt)}">
        <p class="meta">집계 예시 · 아래 두 차로에서 오른쪽으로 가는 차만 셉니다.</p>
      </div>
    </section>
    <section id="research" class="features-section" aria-labelledby="features-title">
      <h2 id="features-title">내 컴퓨터에서 진행하는 실험</h2>
      <div class="feature-grid">
        <article class="feature">
          <span class="feature-number">01</span>
          <h3>같은 차를 한 번만 세기</h3>
          <p>저장한 도로 영상을 열면 AI가 차량을 찾아 사각형을 그립니다. 화면 속 차량에 임시 번호를 붙여 같은 번호가 기준선을 처음 통과할 때 한 번만 셉니다.</p>
        </article>
        <article class="feature">
          <span class="feature-number">02</span>
          <h3>차로와 방향을 바꿔 보기</h3>
          <p>교차로에서 관심 있는 차로만 선택하거나 반대편 차로를 제외합니다. 기준선이나 구역을 바꾸면 이미 분석한 구간의 통과 대수를 다시 계산합니다.</p>
        </article>
        <article class="feature">
          <span class="feature-number">03</span>
          <h3>차량 사진으로 모델 비교하기</h3>
          <p>차량 한 대씩 잘라 둔 사진으로 승용차, 픽업, 기타 차량을 구분하도록 모델을 훈련합니다. 같은 사진에 서로 다른 답을 낸 경우를 찾아 어떤 모습에서 헷갈렸는지 살펴봅니다.</p>
        </article>
      </div>
    </section>
    <section class="story-feature" id="its" aria-labelledby="its-title">
      <div>
        <p class="eyebrow">다음 실험</p>
        <h2 id="its-title">공공 영상 활용 계획</h2>
      </div>
      <div>
        <p><strong>국가교통정보센터(ITS) CCTV 화상자료</strong> 이용 승인을 받은 뒤, 도로 CCTV 한 채널을 연구용 컴퓨터에서 수신해 차량을 방향별로 집계할 예정입니다.</p>
        <p>공공 영상은 공개하거나 녹화하지 않으며, 외부 AI에 보내거나 모델 학습에 사용하지 않습니다. 차종 분류 실습에는 별도로 확보한 차량 사진을 사용합니다.</p>
        <p>이 페이지는 프로젝트 소개용입니다. 영상 수신과 분석은 개발자의 로컬 환경에서만 진행합니다.</p>
      </div>
    </section>`;
}
