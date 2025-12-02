document.addEventListener("DOMContentLoaded", function(){
  var page = document.body.dataset.page || "home";
  document.querySelectorAll(".nav a").forEach(function(a){ if(a.dataset.to === page) a.classList.add("active"); });
  document.querySelectorAll(".open-project").forEach(function(btn){ btn.addEventListener("click", function(){ var id=this.dataset.id; openModal(id); }); });
  document.querySelectorAll(".modal .close-btn").forEach(function(b){ b.addEventListener("click", closeModal); });
  document.querySelectorAll(".modal").forEach(function(m){ m.addEventListener("click", function(e){ if(e.target===m) closeModal(); }); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeModal(); });
  var form = document.querySelector("#contact-form");
  if(form){ form.addEventListener("submit", function(ev){ ev.preventDefault(); var name=form.querySelector("[name=name]").value.trim(); var email=form.querySelector("[name=email]").value.trim(); var msg=form.querySelector("[name=message]").value.trim(); if(!name||!email||!msg){ showFormMessage("Please fill in all fields.", true); return; } if(!email.includes("@")){ showFormMessage("Please enter a valid email.", true); return; } showFormMessage("Thanks! Message sent (mock).", false); form.reset(); }); }
  function openModal(id){ var m=document.querySelector(".modal[data-id='"+id+"']"); if(!m) return; m.classList.add("show"); var focusable=m.querySelector("button, [href], input, textarea, [tabindex]"); if(focusable) focusable.focus(); }
  function closeModal(){ document.querySelectorAll(".modal.show").forEach(function(m){ m.classList.remove("show"); }); }
  function showFormMessage(msg,isError){ var el=document.getElementById("form-msg"); if(!el) return; el.textContent=msg; el.style.color=isError?"tomato":"lightgreen"; }
});


// --- Decorative JS ---
(function(){
  // sparkle effect: create small particles on button hover/click
  function spawnSparkles(btn, count){
    for(var i=0;i<count;i++){
      var s = document.createElement('div');
      s.className = 'sparkle';
      s.style.left = (10 + Math.random()* (btn.offsetWidth-20)) + 'px';
      s.style.top = (6 + Math.random()* (btn.offsetHeight-12)) + 'px';
      var size = 4 + Math.random()*8;
      s.style.width = s.style.height = size + 'px';
      s.style.borderRadius = (Math.random()>0.5?2:0) + 'px';
      btn.appendChild(s);
      // animate
      requestAnimationFrame(function(el){ return function(){ el.style.transform='scale(1.2)'; el.style.opacity='1'; }; }(s));
      setTimeout((function(el){ return function(){ el.style.transition='all 520ms ease'; el.style.transform='translateY(-18px) scale(.6)'; el.style.opacity='0'; }; }(s)), 80 + Math.random()*200);
      setTimeout((function(el){ return function(){ el.parentNode && el.parentNode.removeChild(el); }; }(s)), 700);
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    // attach to .btn elements
    document.querySelectorAll('.btn').forEach(function(b){
      b.addEventListener('mouseenter', function(){ b.classList.add('sparkle-active'); spawnSparkles(b, 3); });
      b.addEventListener('click', function(){ spawnSparkles(b, 6); });
      b.addEventListener('mouseleave', function(){ b.classList.remove('sparkle-active'); });
    });

    // skill bars animate when scrolled into view
    var skillBars = document.querySelectorAll('.skill .bar .fill');
    function animateSkills(){
      var viewportHeight = window.innerHeight;
      skillBars.forEach(function(fill){
        var rect = fill.getBoundingClientRect();
        if(rect.top < viewportHeight - 50){
          var pct = fill.getAttribute('data-pct') || '80';
          fill.style.width = pct + '%';
        }
      });
    }
    animateSkills();
    window.addEventListener('scroll', animateSkills);

    // create floating pixels
    for(var i=0;i<6;i++){
      var p = document.createElement('div');
      p.className='pixel-floating';
      p.style.left = (10 + Math.random()*80) + '%';
      p.style.top = (10 + Math.random()*70) + '%';
      p.style.animationDelay = (Math.random()*3) + 's';
      document.body.appendChild(p);
    }

    // add starfield element
    var sf = document.createElement('div');
    sf.className = 'starfield';
    document.body.appendChild(sf);
  });
})();
