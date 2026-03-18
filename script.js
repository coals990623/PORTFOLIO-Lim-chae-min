console.log("My Spatial Design Portfolio page loaded.");

// PDF 상세 설명 모달
const overlay = document.getElementById("overlay-backdrop");
const detailModal = document.getElementById("detail-modal");
const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailBody = document.getElementById("detail-body");
const detailButtons = document.querySelectorAll(".pdf-button");
const closeButton = document.querySelector(".detail-close");

function openDetail(button) {
  const image = button.getAttribute("data-image");
  const title = button.getAttribute("data-title");
  const body = button.getAttribute("data-body");

  if (image) {
    detailImage.src = image;
  }
  detailTitle.textContent = title || "";
  detailBody.textContent = body || "";

  overlay.classList.add("is-open");
  detailModal.classList.add("is-open");
}

function closeDetail() {
  overlay.classList.remove("is-open");
  detailModal.classList.remove("is-open");
}

detailButtons.forEach((button) => {
  if (!button.getAttribute("data-image")) return;
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    openDetail(button);
  });
});

if (closeButton) {
  closeButton.addEventListener("click", () => {
    closeDetail();
  });
}

// 상단 네비게이션: 버튼을 누르면 각 섹션을 "화면 교체"처럼 보여주기
const navLinks = document.querySelectorAll(".nav-link");
const heroNav = document.querySelector(".hero-nav");
const backButton = document.getElementById("back-button");
const sections = {
  "#section-profile": document.getElementById("section-profile"),
  "#section-work": document.getElementById("section-work"),
  "#section-contact": document.getElementById("section-contact"),
};

function showSection(targetSelector) {
  // 네비게이션 숨기고 섹션 보여주기
  if (heroNav) {
    heroNav.classList.remove("hero-visible", "hero-entering");
    heroNav.style.display = "none";
  }

  Object.values(sections).forEach((sec) => {
    if (!sec) return;
    sec.classList.remove("section-visible", "section-exiting");
    sec.style.display = ""; /* Back에서 넣은 display:none 해제 */
  });

  const target = sections[targetSelector];
  if (target) {
    target.style.display = "block";
    target.classList.add("section-visible");
  }

  if (backButton) {
    backButton.style.display = "inline-flex";
  }
}

function backToMenu() {
  const visibleSection = Object.values(sections).find((sec) =>
    sec && sec.classList.contains("section-visible")
  );

  if (backButton) {
    backButton.style.opacity = "0";
    backButton.style.transition = "opacity 0.25s ease";
  }

  if (visibleSection) {
    visibleSection.classList.add("section-exiting");

    setTimeout(() => {
      Object.values(sections).forEach((sec) => {
        if (!sec) return;
        sec.classList.remove("section-visible", "section-exiting");
        sec.style.display = "none";
      });

      if (heroNav) {
        heroNav.style.display = "flex";
        heroNav.classList.add("hero-entering");
        heroNav.offsetHeight; // reflow
        requestAnimationFrame(() => {
          heroNav.classList.remove("hero-entering");
          heroNav.classList.add("hero-visible");
        });
      }

      if (backButton) {
        backButton.style.display = "none";
        backButton.style.opacity = "";
        backButton.style.transition = "";
      }
    }, 400);
  } else {
    Object.values(sections).forEach((sec) => {
      if (!sec) return;
      sec.classList.remove("section-visible", "section-exiting");
      sec.style.display = "none";
    });
    if (heroNav) {
      heroNav.style.display = "flex";
      heroNav.classList.add("hero-visible");
    }
    if (backButton) {
      backButton.style.display = "none";
      backButton.style.opacity = "";
      backButton.style.transition = "";
    }
  }
}

navLinks.forEach((link) => {
  const targetSelector = link.getAttribute("data-target");
  if (!targetSelector) return;

  link.addEventListener("click", () => {
    showSection(targetSelector);
  });
});

if (backButton) {
  backButton.addEventListener("click", backToMenu);
}

// 자기소개서 관련 아카이브: 화살표 스크롤 + 이미지 클릭 시 확대(라이트박스) + 방향키 넘기기
const archiveScroll = document.getElementById("archive-scroll");
const archiveArrowLeft = document.querySelector(".archive-arrow-left");
const archiveArrowRight = document.querySelector(".archive-arrow-right");
const archiveLightbox = document.getElementById("archive-lightbox");
const archiveLightboxImg = document.getElementById("archive-lightbox-img");
const archiveLightboxClose = document.querySelector(".archive-lightbox-close");
const archiveLightboxBackdrop = document.querySelector(".archive-lightbox-backdrop");
const archiveItems = document.querySelectorAll(".archive-item");

const ARCHIVE_ITEM_WIDTH = 252; // 240px + 12px gap

// 아카이브 이미지 목록 (HTML .archive-item 기준)
const archiveImageList = Array.from(archiveItems).map((item) => {
  const img = item.querySelector("img");
  return img ? (img.getAttribute("src") || img.currentSrc) : "";
}).filter(Boolean);

let archiveLightboxIndex = 0;
var archiveZoomLevel = 1;
var ARCHIVE_ZOOM_MIN = 0.5;
var ARCHIVE_ZOOM_MAX = 2;
var ARCHIVE_ZOOM_STEP = 0.25;

function setArchiveZoom(value) {
  archiveZoomLevel = Math.max(ARCHIVE_ZOOM_MIN, Math.min(ARCHIVE_ZOOM_MAX, value));
  if (archiveLightbox) {
    archiveLightbox.style.setProperty("--archive-zoom", String(archiveZoomLevel));
  }
  var label = document.getElementById("archive-zoom-value");
  if (label) label.textContent = Math.round(archiveZoomLevel * 100) + "%";
}

function openArchiveLightbox(index) {
  if (!archiveLightbox || !archiveLightboxImg || !archiveImageList.length) return;
  archiveLightboxIndex = (index + archiveImageList.length) % archiveImageList.length;
  archiveLightboxImg.src = archiveImageList[archiveLightboxIndex];
  archiveLightbox.classList.add("is-open");
  setArchiveZoom(1);
}

function closeArchiveLightbox() {
  if (archiveLightbox) {
    archiveLightbox.classList.remove("is-open");
  }
}

function showArchivePrev() {
  if (archiveImageList.length === 0) return;
  archiveLightboxIndex = (archiveLightboxIndex - 1 + archiveImageList.length) % archiveImageList.length;
  archiveLightboxImg.src = archiveImageList[archiveLightboxIndex];
}

function showArchiveNext() {
  if (archiveImageList.length === 0) return;
  archiveLightboxIndex = (archiveLightboxIndex + 1) % archiveImageList.length;
  archiveLightboxImg.src = archiveImageList[archiveLightboxIndex];
}

function onArchiveLightboxKeydown(e) {
  if (!archiveLightbox || !archiveLightbox.classList.contains("is-open")) return;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    showArchivePrev();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    showArchiveNext();
  } else if (e.key === "Escape") {
    e.preventDefault();
    closeArchiveLightbox();
  }
}

document.addEventListener("keydown", onArchiveLightboxKeydown);

if (archiveArrowLeft && archiveScroll) {
  archiveArrowLeft.addEventListener("click", () => {
    archiveScroll.scrollBy({ left: -ARCHIVE_ITEM_WIDTH, behavior: "smooth" });
  });
}

if (archiveArrowRight && archiveScroll) {
  archiveArrowRight.addEventListener("click", () => {
    archiveScroll.scrollBy({ left: ARCHIVE_ITEM_WIDTH, behavior: "smooth" });
  });
}

archiveItems.forEach((item, index) => {
  const img = item.querySelector("img");
  if (!img) return;
  item.addEventListener("click", (e) => {
    e.preventDefault();
    openArchiveLightbox(index);
  });
});

if (archiveLightboxClose) {
  archiveLightboxClose.addEventListener("click", closeArchiveLightbox);
}

if (archiveLightboxBackdrop) {
  archiveLightboxBackdrop.addEventListener("click", closeArchiveLightbox);
}

var archiveZoomInBtn = document.getElementById("archive-zoom-in");
var archiveZoomOutBtn = document.getElementById("archive-zoom-out");
if (archiveZoomInBtn) archiveZoomInBtn.addEventListener("click", function (e) { e.stopPropagation(); setArchiveZoom(archiveZoomLevel + ARCHIVE_ZOOM_STEP); });
if (archiveZoomOutBtn) archiveZoomOutBtn.addEventListener("click", function (e) { e.stopPropagation(); setArchiveZoom(archiveZoomLevel - ARCHIVE_ZOOM_STEP); });

// Work 프로젝트 갤러리: 카드 클릭 → JPG 한 장씩 화면 꽉 차게, 아래로 스크롤
const workGallery = document.getElementById("work-gallery");
const workGalleryScroll = document.getElementById("work-gallery-scroll");
const workGallerySlides = document.getElementById("work-gallery-slides");
const workGalleryClose = document.querySelector(".work-gallery-close");
const workProjectCards = document.querySelectorAll(".work-project-card");

function openWorkGallery(folder, count) {
  if (!workGallery || !workGallerySlides) return;
  const num = parseInt(count, 10) || 0;
  workGallerySlides.innerHTML = "";
  for (let i = 1; i <= num; i++) {
    const slide = document.createElement("div");
    slide.className = "work-gallery-slide";
    if ((folder === "work2" || folder === "work5") && i >= 4) {
      slide.classList.add("work-gallery-slide--alt");
    }
    const img = document.createElement("img");
    img.src = folder + "/" + i + ".jpg";
    img.alt = "프로젝트 이미지 " + i;
    if ((folder === "work2" || folder === "work5") && i >= 4) {
      img.classList.add("work-gallery-img-alt");
    }
    if (i === 1 && (folder === "work2" || folder === "work5") && num >= 4) {
      img.addEventListener("load", function () {
        requestAnimationFrame(syncAltImageWidths);
      });
    }
    slide.appendChild(img);
    workGallerySlides.appendChild(slide);
  }
  workGallery.classList.add("is-open");
  if (workGalleryScroll) workGalleryScroll.scrollTop = 0;
  document.body.style.overflow = "hidden";
  setGalleryZoom(1);
  requestAnimationFrame(function () {
    requestAnimationFrame(syncAltImageWidths);
  });
  setTimeout(syncAltImageWidths, 150);
}

function syncAltImageWidths() {
  if (!workGallerySlides) return;
  var firstImg = workGallerySlides.querySelector(".work-gallery-slide img:not(.work-gallery-img-alt)");
  var altImgs = workGallerySlides.querySelectorAll(".work-gallery-slide img.work-gallery-img-alt");
  if (!firstImg || altImgs.length === 0) return;
  var w = firstImg.getBoundingClientRect().width;
  if (w && w > 0) {
    altImgs.forEach(function (img) {
      img.style.width = w + "px";
      img.style.maxWidth = w + "px";
      img.style.maxHeight = "none";
      img.style.height = "auto";
    });
  }
}

function closeWorkGallery() {
  if (workGallery) workGallery.classList.remove("is-open");
  document.body.style.overflow = "";
}

var galleryZoomLevel = 1;
var GALLERY_ZOOM_MIN = 0.5;
var GALLERY_ZOOM_MAX = 2;
var GALLERY_ZOOM_STEP = 0.25;

function setGalleryZoom(value) {
  galleryZoomLevel = Math.max(GALLERY_ZOOM_MIN, Math.min(GALLERY_ZOOM_MAX, value));
  if (workGallery) {
    workGallery.style.setProperty("--gallery-zoom", String(galleryZoomLevel));
  }
  var label = document.getElementById("work-gallery-zoom-value");
  if (label) label.textContent = Math.round(galleryZoomLevel * 100) + "%";
  requestAnimationFrame(function () {
    syncAltImageWidths();
  });
}

function galleryZoomIn() {
  setGalleryZoom(galleryZoomLevel + GALLERY_ZOOM_STEP);
}

function galleryZoomOut() {
  setGalleryZoom(galleryZoomLevel - GALLERY_ZOOM_STEP);
}

var btnZoomIn = document.getElementById("work-gallery-zoom-in");
var btnZoomOut = document.getElementById("work-gallery-zoom-out");
if (btnZoomIn) btnZoomIn.addEventListener("click", galleryZoomIn);
if (btnZoomOut) btnZoomOut.addEventListener("click", galleryZoomOut);

workProjectCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest(".work-pdf-download") || e.target.closest(".work-process-btn")) return;
    const folder = card.getAttribute("data-folder");
    const count = card.getAttribute("data-count");
    if (folder && count) openWorkGallery(folder, count);
  });
});

if (workGalleryClose) {
  workGalleryClose.addEventListener("click", closeWorkGallery);
}

// Process 라이트박스 (프로젝트 3,4,5): 어두운 전체화면 + 사진 절반 크기, 좌우 화살표로 넘기기
var processLightbox = document.getElementById("process-lightbox");
var processImgPrev = document.getElementById("process-img-prev");
var processImgPrevPrev = document.getElementById("process-img-prev-prev");
var processImgCurrent = document.getElementById("process-img-current");
var processImgNext = document.getElementById("process-img-next");
var processImgNextNext = document.getElementById("process-img-next-next");
var processTrack = document.getElementById("process-track");
var processLightboxClose = document.querySelector(".process-lightbox-close");
var processLightboxBackdrop = document.querySelector(".process-lightbox-backdrop");
var processLightboxPrev = document.querySelector(".process-lightbox-prev");
var processLightboxNext = document.querySelector(".process-lightbox-next");

var processImageList = [];
var processIndex = 0;
var processIsAnimating = false;
var processSlidePrev = document.querySelector(".process-slide--prev");
var processSlideCurrent = document.querySelector(".process-slide--current");
var processSlideNext = document.querySelector(".process-slide--next");

function getProcessImageSrc(folder, i) {
  var filename = i + ".jpg";
  if (folder === "process5" && i === 19) filename = "19 (2).jpg";
  return folder + "/" + filename;
}

function setProcessTriplet() {
  if (!processImgCurrent || processImageList.length === 0) return;
  var total = processImageList.length;
  var prevIndex = (processIndex - 1 + total) % total;
  var nextIndex = (processIndex + 1) % total;
  processImgPrev.src = processImageList[prevIndex] || "";
  if (processImgPrevPrev) processImgPrevPrev.src = processImageList[(processIndex - 2 + total) % total] || "";
  processImgCurrent.src = processImageList[processIndex] || "";
  processImgNext.src = processImageList[nextIndex] || "";
  if (processImgNextNext) processImgNextNext.src = processImageList[(processIndex + 2) % total] || "";
  var counter = document.getElementById("process-counter");
  if (counter) counter.textContent = (processIndex + 1) + "/" + total;
}

function animateProcess(direction) {
  if (!processLightbox || processIsAnimating) return;
  if (processImageList.length <= 1) return;
  processIsAnimating = true;
  processLightbox.classList.add("is-animating");
  processLightbox.classList.toggle("shift-next", direction > 0);
  processLightbox.classList.toggle("shift-prev", direction < 0);

  var onDone = function (e) {
    if (!processSlideCurrent) return;
    if (e.target !== processSlideCurrent) return;
    if (e.propertyName && e.propertyName !== "left") return;
    processLightbox.removeEventListener("transitionend", onDone);
    var total = processImageList.length;
    processIndex = (processIndex + (direction > 0 ? 1 : -1) + total) % total;
    setProcessTriplet();
    processIsAnimating = false;
    if (processTrack) processTrack.classList.add("process-no-transition");
    processLightbox.classList.remove("is-animating", "shift-next", "shift-prev");
    processLightbox.offsetHeight;
    if (processTrack) processTrack.classList.remove("process-no-transition");
  };
  processLightbox.addEventListener("transitionend", onDone);
}

function openProcessLightbox(folder, count) {
  if (!processLightbox || !processImgCurrent) return;
  var num = parseInt(count, 10) || 0;
  processImageList = [];
  for (var i = 1; i <= num; i++) {
    processImageList.push(getProcessImageSrc(folder, i));
  }
  processIndex = 0;
  if (processImageList.length > 0) {
    setProcessTriplet();
    if (processTrack) {
      // no-op (new layout uses absolute positioning)
    }
    processLightbox.classList.add("is-open");
  }
}

function closeProcessLightbox() {
  if (processLightbox) processLightbox.classList.remove("is-open");
}

function showProcessPrev() {
  animateProcess(-1);
}

function showProcessNext() {
  animateProcess(1);
}

function onProcessLightboxKeydown(e) {
  if (!processLightbox || !processLightbox.classList.contains("is-open")) return;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    showProcessPrev();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    showProcessNext();
  } else if (e.key === "Escape") {
    e.preventDefault();
    closeProcessLightbox();
  }
}

document.addEventListener("keydown", onProcessLightboxKeydown);

document.querySelectorAll(".work-process-btn").forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    var card = btn.closest(".work-project-card");
    if (!card) return;
    var folder = card.getAttribute("data-process-folder");
    var count = card.getAttribute("data-process-count");
    if (folder && count) openProcessLightbox(folder, count);
  });
});

if (processLightboxClose) processLightboxClose.addEventListener("click", closeProcessLightbox);
if (processLightboxBackdrop) processLightboxBackdrop.addEventListener("click", closeProcessLightbox);
if (processLightboxPrev) processLightboxPrev.addEventListener("click", function (e) { e.stopPropagation(); showProcessPrev(); });
if (processLightboxNext) processLightboxNext.addEventListener("click", function (e) { e.stopPropagation(); showProcessNext(); });

// PDF 다운로드: 링크 클릭 시 열리지 않고 파일로 저장되도록
document.querySelectorAll(".work-pdf-download").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const url = link.getAttribute("href");
    const filename = url.split("/").pop() || "download.pdf";
    fetch(url, { mode: "same-origin" })
      .then((res) => res.blob())
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = filename;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
      })
      .catch(() => {
        window.location.href = url;
      });
  });
});