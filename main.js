// Improved, formatted main.js - original behavior preserved
var audio = document.getElementById('audioPlayer');
var loader = document.getElementById('preloader');

function settingtoggle() {
	var sc = document.getElementById('setting-container');
	if (sc) sc.classList.toggle('settingactivate');
	var v = document.getElementById('visualmodetogglebuttoncontainer');
	if (v) v.classList.toggle('visualmodeshow');
	var s = document.getElementById('soundtogglebuttoncontainer');
	if (s) s.classList.toggle('soundmodeshow');
}

function playpause() {
	var sw = document.getElementById('switchforsound');
	if (!sw || !sw.checked) {
		if (audio) audio.pause();
	} else {
		if (audio) audio.play();
	}
}

function visualmode() {
	document.body.classList.toggle('light-mode');
	document.querySelectorAll('.needtobeinvert').forEach(function (e) {
		e.classList.toggle('invertapplied');
	});
}

window.addEventListener('load', function () {
	if (loader) loader.style.display = 'none';
	var hey = document.querySelector('.hey');
	if (hey) hey.classList.add('popup');
});

var emptyArea = document.getElementById('emptyarea');
var mobileTogglemenu = document.getElementById('mobiletogglemenu');

function hamburgerMenu() {
	document.body.classList.toggle('stopscrolling');
	var mt = document.getElementById('mobiletogglemenu');
	if (mt) mt.classList.toggle('show-toggle-menu');
	document.getElementById('burger-bar1')?.classList.toggle('hamburger-animation1');
	document.getElementById('burger-bar2')?.classList.toggle('hamburger-animation2');
	document.getElementById('burger-bar3')?.classList.toggle('hamburger-animation3');
}

function hidemenubyli() {
	document.body.classList.toggle('stopscrolling');
	var mt = document.getElementById('mobiletogglemenu');
	if (mt) mt.classList.remove('show-toggle-menu');
	document.getElementById('burger-bar1')?.classList.remove('hamburger-animation1');
	document.getElementById('burger-bar2')?.classList.remove('hamburger-animation2');
	document.getElementById('burger-bar3')?.classList.remove('hamburger-animation3');
}

const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('.navbar .navbar-tabs .navbar-tabs-ul li');
const mobilenavLi = document.querySelectorAll('.mobiletogglemenu .mobile-navbar-tabs-ul li');

window.addEventListener('scroll', () => {
	let current = '';
	sections.forEach((sec) => {
		let top = sec.offsetTop;
		// keep original threshold behavior
		if (pageYOffset >= top - 200) current = sec.getAttribute('id');
	});

	mobilenavLi.forEach((li) => {
		li.classList.remove('activeThismobiletab');
		if (li.classList.contains(current)) li.classList.add('activeThismobiletab');
	});

	navLi.forEach((li) => {
		li.classList.remove('activeThistab');
		if (li.classList.contains(current)) li.classList.add('activeThistab');
	});
});

console.log('%c Designed and Developed by Torrefranca ', 'background-image: linear-gradient(90deg,#8000ff,#6bc5f8); color: white;font-weight:900;font-size:1rem; padding:20px;');

let mybutton = document.getElementById('backtotopbutton');

function scrollFunction() {
	if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) mybutton.style.display = 'block';
	else mybutton.style.display = 'none';
}

function scrolltoTopfunction() {
	document.body.scrollTop = 0;
	document.documentElement.scrollTop = 0;
}

window.onscroll = function () { scrollFunction(); };

document.addEventListener('contextmenu', function (e) { if (e.target.nodeName === 'IMG') e.preventDefault(); }, false);

let Pupils = document.getElementsByClassName('footer-pupil');
let pupilsArr = Array.from(Pupils);
let pupilStartPoint = -10;
let pupilRangeX = 20;
let pupilRangeY = 15;
let mouseXStartPoint = 0;
let mouseXEndPoint = window.innerWidth;
let currentXPosition = 0;
let fracXValue = 0;
let mouseYEndPoint = window.innerHeight;
let currentYPosition = 0;
let fracYValue = 0;
let mouseXRange = mouseXEndPoint - mouseXStartPoint;

const mouseMove = (e) => {
	fracXValue = (currentXPosition = e.clientX - mouseXStartPoint) / mouseXRange;
	fracYValue = (currentYPosition = e.clientY) / mouseYEndPoint;
	let tx = pupilStartPoint + fracXValue * pupilRangeX;
	let ty = pupilStartPoint + fracYValue * pupilRangeY;
	pupilsArr.forEach((p) => { p.style.transform = `translate(${tx}px, ${ty}px)`; });
};

const windowResize = (e) => {
	mouseXEndPoint = window.innerWidth;
	mouseYEndPoint = window.innerHeight;
	mouseXRange = mouseXEndPoint - mouseXStartPoint;
};

window.addEventListener('mousemove', mouseMove);
window.addEventListener('resize', windowResize);

/* --- Moved from index.html --- */
// Safe gtag wrapper (keeps previous behavior but won't error if analytics isn't present)
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
try {
	gtag('js', new Date());
	gtag('config', 'G-YMWDE0VTD3');
} catch (e) {
	// ignore if gtag not available
}

// Initialize AOS if available
if (window.AOS && typeof window.AOS.init === 'function') {
	window.AOS.init();
} else {
	// If AOS isn't loaded yet, try to initialize after DOMContentLoaded
	document.addEventListener('DOMContentLoaded', function () {
		if (window.AOS && typeof window.AOS.init === 'function') window.AOS.init();
	});
}

// Open resume URL (kept same path as original)
function openURL() {
	// Use the local resume PDF present in the repository
	var url = "src/pdf/Sherry Resume.pdf";
	window.open(url, '_blank');
}

// Custom cursor handlers (moved from inline script)
const cursorInner = document.getElementById('cursor-inner');
const cursorOuter = document.getElementById('cursor-outer');
const links = document.querySelectorAll('a,label,button');
if (cursorInner && cursorOuter) {
	document.addEventListener('mousemove', function (e) {
		const posX = e.clientX;
		const posY = e.clientY;

		cursorInner.style.left = posX + 'px';
		cursorInner.style.top = posY + 'px';

		cursorOuter.animate({ left: posX + 'px', top: posY + 'px' }, { duration: 500, fill: 'forwards' });

		links.forEach(link => {
			link.addEventListener('mouseenter', () => {
				cursorInner.classList.add('hover');
				cursorOuter.classList.add('hover');
			});
			link.addEventListener('mouseleave', () => {
				cursorInner.classList.remove('hover');
				cursorOuter.classList.remove('hover');
			});
		});
	});
}

// Wire elements that previously used inline onclick attributes
document.addEventListener('DOMContentLoaded', function () {
	var hamburgerBtn = document.getElementById('hamburger-button');
	if (hamburgerBtn) hamburgerBtn.addEventListener('click', hamburgerMenu);

	var mobileIds = ['home-mobile-tab','aboutme-mobile-tab','skills-mobile-tab','projects-mobile-tab'];
	mobileIds.forEach(function(id){
		var el = document.getElementById(id);
		if (el) el.addEventListener('click', hidemenubyli);
	});

	var switchSetting = document.getElementById('switchforsetting');
	if (switchSetting) switchSetting.addEventListener('change', settingtoggle);

	var switchVisual = document.getElementById('switchforvisualmode');
	if (switchVisual) switchVisual.addEventListener('change', visualmode);

	var switchSound = document.getElementById('switchforsound');
	if (switchSound) switchSound.addEventListener('change', playpause);

	var resumeBtn = document.getElementById('resume-btn');
	if (resumeBtn) resumeBtn.addEventListener('click', openURL);

	var backBtn = document.getElementById('backtotopbutton');
	if (backBtn) backBtn.addEventListener('click', scrolltoTopfunction);
});

