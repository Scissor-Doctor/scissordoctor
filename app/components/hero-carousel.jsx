'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Icon from './ui-icon';

const slides = [
  { label: '가위닥터 사사끼', title: '헤어·애견 가위', accent: '연마·판매 전문', description: '헤어 미용 가위와 애견 미용 가위를 판매하고 연마합니다. 전국 택배 접수.', image: '/images/hero-sharpening-autumn.png', video: '/videos/grooming-hero.mp4', alt: '가을빛이 비치는 작업대의 숫돌과 일자 가위', action: '연마·구매 상담' },
  { label: '헤어 미용 가위', title: '헤어 미용 가위', accent: '연마와 구매', description: '커트에 쓰는 일자 가위부터 숱가위까지. 새 가위 구매와 쓰던 가위 연마를 상담하세요.', image: '/images/hero-hair-autumn.png', alt: '크림색 린넨과 빗 옆에 놓인 헤어 미용 가위', action: '헤어 가위 상담' },
  { label: '애견 미용 가위', title: '애견 미용 가위', accent: '연마와 구매', description: '애견 미용에 쓰는 일자·커브·요술가위를 살펴보고, 손에 익은 가위는 연마를 맡겨보세요.', image: '/images/hero-pet-autumn.png', alt: '린넨과 마른 단풍잎 옆에 놓인 애견미용 커브 가위', action: '애견 가위 상담' },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoOptIn, setVideoOptIn] = useState(false);
  const videoRef = useRef(null);
  const hasVideo = Boolean(slides[active].video && !videoFailed);
  const showVideo = hasVideo && (!reducedMotion || videoOptIn);
  const startPoint = useRef(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused || reducedMotion || showVideo) return;
    const timer = window.setTimeout(() => setActive(value => (value + 1) % slides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [active, playing, hovered, focused, reducedMotion, showVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion ? videoOptIn : playing) {
      video.play().catch(error => {
        if (error.name !== 'AbortError') setVideoFailed(true);
      });
    } else {
      video.pause();
    }
  }, [playing, reducedMotion, showVideo, videoOptIn]);

  function goTo(value) {
    setPlaying(false);
    setActive((value + slides.length) % slides.length);
  }

  return <section className="hero-carousel" aria-label="헤어·애견 미용 가위 연마와 판매 안내" aria-roledescription="캐러셀" tabIndex={0}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    onKeyDown={event => { if (event.target !== event.currentTarget) return; if (event.key === 'ArrowRight') { event.preventDefault(); goTo(active + 1); } if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(active - 1); } }}>
    <h1 className="sr-only">헤어·애견 미용 가위 연마·판매 전문, 가위닥터 사사끼</h1>
    <div className="carousel-viewport">
      <div className="carousel-track" style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((slide, index) => <div className="carousel-slide" key={slide.image} role="group" aria-roledescription="슬라이드" aria-label={`${index + 1} / ${slides.length}: ${slide.label}`} aria-hidden={active !== index} inert={active !== index}>
          <div className="carousel-copy">
            <p className="eyebrow"><Icon name="scissors"/>{slide.label}</p>
            <h2>{slide.title}<br/><span>{slide.accent}</span></h2>
            <p className="carousel-description">{slide.description}</p>
            <div className="carousel-actions"><a className="button" href="tel:01065644992"><Icon name="phone"/>{slide.action}</a><a className="text-link" href="/products">미용 가위 보기</a></div>
          </div>
          <div className="carousel-image" onPointerDown={event => { startPoint.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
            onPointerCancel={() => { startPoint.current = null; }}
            onPointerUp={event => { const start = startPoint.current; startPoint.current = null; if (!start) return; const dx = event.clientX - start.x; const dy = event.clientY - start.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) goTo(active + (dx < 0 ? 1 : -1)); }}>
            <Image src={slide.image} alt={slide.alt} fill priority={index === 0} sizes="100vw" draggable={false}/>
            {showVideo && active === index && <video
              ref={videoRef}
              className="carousel-video"
              src={slide.video}
              poster={slide.image}
              muted
              playsInline
              loop
              preload="none"
              aria-hidden="true"
              onError={() => setVideoFailed(true)}
            />}
          </div>
        </div>)}
      </div>
    </div>
    <div className="carousel-toolbar">
      <span className="carousel-region">부산 가위닥터 사사끼 · 전국 연마·수리 택배 접수</span>
      <div className="carousel-controls">
        <button type="button" onClick={() => goTo(active - 1)} aria-label="이전 광고">←</button>
        <div className="carousel-dots" aria-label="광고 선택">{slides.map((slide, index) => <button type="button" key={slide.image} aria-label={`${index + 1}번 광고: ${slide.label}`} aria-current={active === index ? 'true' : undefined} className={active === index ? 'is-active' : ''} onClick={() => goTo(index)}><span/></button>)}</div>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="다음 광고">→</button>
        {reducedMotion && hasVideo && <button type="button" className="carousel-play" onClick={() => setVideoOptIn(value => !value)} aria-label={videoOptIn ? '배경 영상 정지' : '배경 영상 재생'}>{videoOptIn ? 'Ⅱ' : '▶'}</button>}
        {!reducedMotion && <button type="button" className="carousel-play" onClick={() => setPlaying(value => !value)} aria-label={playing ? '자동 재생 정지' : '자동 재생 시작'}>{playing ? 'Ⅱ' : '▶'}</button>}
        <span className="carousel-counter" aria-live={playing ? 'off' : 'polite'}>{String(active + 1).padStart(2, '0')} / 03</span>
      </div>
    </div>
    <div className="carousel-credentials"><span><Icon name="award"/><strong>30년</strong> 가위 연마 경력</span><span><Icon name="users"/><strong>약 1,000명</strong> 함께하는 고객</span><span><Icon name="package"/>전국 택배 접수</span></div>
  </section>;
}
