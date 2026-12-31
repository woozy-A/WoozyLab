import { escapeHTML as e, appRoute } from './layout.mjs';

export function sailCoachProduct(app, url) {
  const [home, ...shots] = app.screenshots;
  const preview = (shot, first = false) => `<a class="sc-device${shot.path.endsWith('/watch.png') ? ' sc-watch' : ''}" href="${url(shot.path)}" aria-label="${e(shot.alt)} 크게 보기"><img alt="${e(shot.alt)}" src="${url(shot.path)}" ${shot.path.endsWith('/watch.png') ? 'width="416" height="496"' : 'width="1206" height="2622"'} ${first ? 'fetchpriority="high"' : 'loading="lazy"'}></a>`;
  const title = e(app.tagline).replace(/, (.+)$/, ', <span>$1</span>');
  const support = url(appRoute(app,'support','ko'));
  const privacy = url(appRoute(app,'privacy','ko'));
  const screens = shots.map((shot,i) => {
    const {title,description} = app.features[i];
    return `<input id="sl-${i}" name="sc-view" type="radio" aria-describedby="sl-description-${i}" ${i === 0 ? 'checked' : ''}>
    <label for="sl-${i}"><span aria-hidden="true">0${i+1}</span>${e(title)}</label>
    <div class="sc-pane">
      <p id="sl-description-${i}">${e(description)}</p>
      ${preview(shot)}
    </div>`;
  }).join('\n    ');
  return `<section class="product-hero sc-hero" aria-labelledby="product-title">
    <div class="sc-copy">
      <div class="product-identity"><img src="${url(app.icon)}" width="64" height="64" alt=""><span>${e(app.name)}<small>${e(app.platform)} · ${e(app.status)}</small></span></div>
      <h1 id="product-title">${title}</h1>
      <p class="intro">${e(app.summary)}</p>
      <div class="action-links">${app.appStoreURL ? `<a class="button primary" href="${e(app.appStoreURL)}">App Store ↗</a>` : ''}<a class="button ${app.appStoreURL?'secondary':'primary'}" href="#screens">앱 화면 둘러보기 <span aria-hidden="true">↓</span></a><a href="${support}">사용·지원 안내 ↗</a></div>
    </div>
    <div class="sc-visual">
      <svg class="sc-chart" viewBox="0 0 560 610" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
        <defs>
          <pattern id="chart-grid" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0 46V0H46" stroke="#116978" stroke-opacity=".18"/><path d="M20 23h6m-3-3v6" stroke="#206f77" stroke-opacity=".28"/></pattern>
          <path id="base-shore" d="M-30 283C84 261 59 180 131 164S227 125 232-35H-30Z"/>
          <g id="coast"><use href="#base-shore" fill="#b0ddda" stroke="#bee4df" stroke-width="78"/><use href="#base-shore" stroke="#dbf1e7" stroke-width="42"/><use href="#base-shore" fill="#cec388" stroke="#f8efd4" stroke-width="18"/><use href="#base-shore" fill="#acbf90" stroke="#f7d8a0" stroke-width="6"/></g>
        </defs>
        <rect fill="#a9dfe1" width="560" height="610"/>
        <use href="#coast" transform="translate(-84 -55)"/><use href="#coast" transform="translate(666 626) rotate(180)"/>
        <rect width="560" height="610" fill="url(#chart-grid)"/>
        <g stroke="#166370" opacity=".48"><circle cx="280" cy="305" r="224" stroke-dasharray="1.6 10.12" stroke-width="10"/><circle cx="280" cy="305" r="238"/><path d="M16 305H544M280 36V574" stroke-dasharray="2 4"/></g>
        <path d="M-6 514Q49 536 81 517C173 459 12 370 82 312S527 190 487 112C453 47 400 148 494 182Q538 198 572 159" stroke="#12586a" stroke-width="2.6" stroke-dasharray="7 7"/>
        <g fill="#ffb440" stroke="#163b46" stroke-width="2.6"><circle cx="91" cy="441" r="12"/><circle cx="467" cy="128" r="12"/></g>
        <path d="M57 304L68 284L79 304Z" fill="#d64d30"/>
      </svg>
      ${preview(home,true)}
    </div>
  </section>
  <section class="sc-tour" id="screens" aria-labelledby="sc-title">
    <p id="sailcoach" class="eyebrow">SAILCOACH　/　미리보기</p>
    <h2 id="sc-title">그림 교재부터 항해 복기까지</h2>
    <fieldset class="sc-switch">
      <legend>보고 싶은 연습 화면 선택</legend>
      ${screens}
    </fieldset>
    <p class="sc-note">화면을 누르면 크게 볼 수 있어요. 예보와 항해 기록, 워치의 수치는 예시입니다.</p>
  </section>
  <section class="sc-guide" id="support" aria-label="사용 안내">
    <h2>물에 나가기 전에</h2>
    <div>
      <p>한국어로 제공됩니다. iOS 17 또는 iPadOS 17 이상에서 회원 가입이나 위치 권한 없이 교재와 예시 항로를 볼 수 있어요.</p>
      <p>워치 기록 기능은 watchOS 10 이상에서 사용할 수 있어요. 워치 없이도 iPhone에서 항해를 기록할 수 있습니다.</p>
      <p>풍각 나침반은 예보 풍향을 사용해요. 현장의 바람과 다를 수 있으니 실제 항해에서는 강사의 안내와 현장 상황을 먼저 확인하세요.</p>
      <div class="action-links"><a href="${support}">고객지원 ↗</a><a id="privacy" href="${privacy}">개인정보 처리방침 ↗</a><a href="mailto:${e(app.supportEmail)}">이메일 문의 ↗</a></div>
    </div>
  </section>`;
}
