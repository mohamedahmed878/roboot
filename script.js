// متغيرات التحويلات الهندسية الأساسية
let posX = 0, size = 1, bodyAngle = 0, timer = null, step = 0;

// زوايا المفاصل ونقاط ارتكازها (Pivots)
let angles = { head:0, leftArm:0, rightArm:0, leftElbow:0, rightElbow:0, leftLeg:0, rightLeg:0 };
const pivots = { head:"210 122", leftArm:"157 145", rightArm:"263 145", leftElbow:"156 209", rightElbow:"263 209", leftLeg:"187 258", rightLeg:"233 258" };

// دالة تحديث الرسم
function update() {
  document.getElementById("robotSvg").style.transform = `translateX(${posX}px) rotate(${bodyAngle}deg) scale(${size})`;
  for (let p in angles) {
    document.getElementById(p).setAttribute("transform", `rotate(${angles[p]} ${pivots[p]})`);
  }
}

// تحريك مفصل محدد
function movePart(part, deg) {
  angles[part] = Math.max(-60, Math.min(60, angles[part] + deg));
  update();
}

// حركة المشي
function walk() {
  if (timer) return;
  timer = setInterval(() => {
    step += 0.4;
    angles.leftLeg = Math.sin(step) * 25;
    angles.rightLeg = -angles.leftLeg;
    angles.leftArm = -angles.leftLeg * 0.6;
    angles.rightArm = -angles.rightLeg * 0.6;
    update();
  }, 60);
}

function stop() {
  clearInterval(timer); timer = null;
  angles.leftLeg = angles.rightLeg = angles.leftArm = angles.rightArm = 0;
  update();
}

function reset() {
  stop(); posX = 0; size = 1; bodyAngle = 0;
  for (let p in angles) angles[p] = 0;
  update();
}
