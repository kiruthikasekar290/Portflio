const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', document.body.classList.contains('dark'));
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
        themeToggle.setAttribute('aria-pressed', isDark);
    });
}

function showMessage() {
    const about = document.getElementById('about');
    if (about) {
        about.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        window.location.hash = '#about';
    }
}

const faders = document.querySelectorAll('.fade-in, .slide');

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fade => {
    appearOnScroll.observe(fade);
});

(function(){
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    const modalTitle = document.getElementById('modalTitle');
    const modalSkills = document.getElementById('modalSkills');
    const modalClose = modal.querySelector('.modal-close');

    function openModal(title, langs) {
        modalTitle.textContent = title || 'Project';
        modalSkills.innerHTML = '';
        langs.forEach(item => {
            const parts = item.split(':');
            const name = (parts[0] || '').trim();
            const pct = (parts[1] || '0').trim().replace('%','');
            const wrap = document.createElement('div');
            wrap.className = 'skill-item';
            const row = document.createElement('div');
            row.className = 'skill-row';
            const spanName = document.createElement('span');
            spanName.className = 'skill-name';
            spanName.textContent = name;
            const spanPct = document.createElement('span');
            spanPct.className = 'skill-percent';
            spanPct.textContent = pct + '%';
            row.appendChild(spanName);
            row.appendChild(spanPct);
            const bar = document.createElement('div');
            bar.className = 'skill-bar';
            const fill = document.createElement('div');
            fill.className = 'skill-bar-fill';
            fill.style.width = '0';
            fill.style.background = 'linear-gradient(90deg,#6a11cb,#ff4d4d)';
            bar.appendChild(fill);
            wrap.appendChild(row);
            wrap.appendChild(bar);
            modalSkills.appendChild(wrap);
            setTimeout(() => { fill.style.width = pct + '%'; }, 80);
        });
        modal.setAttribute('aria-hidden','false');
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        modal.setAttribute('aria-hidden','true');
        document.body.style.overflow = '';
        modalSkills.innerHTML = '';
    }

    const projects = document.querySelectorAll('.project-card');
    projects.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.dataset.title || card.querySelector('p')?.textContent || 'Project';
            const langs = (card.dataset.langs || '').split(';').filter(Boolean);
            openModal(title, langs);
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    const backdrop = modal.querySelector('.modal-backdrop');
    if (backdrop) backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
    });
})();

(function(){
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => emailjs.init("YOUR_PUBLIC_KEY");
    document.head.appendChild(script);
})();

document.addEventListener('DOMContentLoaded', () => {
    const fills = document.querySelectorAll('.skill-bar-fill');
    if (!fills.length) return;

    const fillObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const pct = el.dataset.percent || '0%';
            requestAnimationFrame(() => {
                el.style.width = pct;
            });
            obs.unobserve(el);
        });
    }, { threshold: 0.25 });

    fills.forEach(f => {
        f.style.width = '0';
        fillObserver.observe(f);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.querySelector("input[type='text']").value;
        const email = form.querySelector("input[type='email']").value;
        const message = form.querySelector("textarea").value;

        if(name.trim() === "" || email.trim() === "" || message.trim() === ""){
            alert("Please fill out all fields.");
            return;
        }

        const params = {
            from_name: name,
            email_id: email,
            message: message
        };

        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", params)
        .then(() => {
            alert("Message sent to your email successfully!");
            form.reset();
        })
        .catch((error) => {
            console.error("Email error:", error);
            alert("Failed to send message. Check console.");
        });
    });
});
