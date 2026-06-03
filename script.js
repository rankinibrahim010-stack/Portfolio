const container = document.getElementById('scroll-container');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('.nav-link');
let isThrottled = false;

const galleryData = {
    roblox: {
        title: "Roblox Projects",
        assets: [
            { type: 'video', src: 'assets/Roblox/20260519-0502-11.0969782.mov' },
            { type: 'video', src: 'assets/Roblox/GDBbeWCfjKiC5cAs.mov' },
            { type: 'image', src: 'assets/Roblox/main_roblox.webp' },
            { type: 'image', src: 'assets/Roblox/Screenshot_2026-05-19_184418.webp' },
            { type: 'image', src: 'assets/Roblox/Screenshot_2026-05-19_191923.webp' }
        ]
    },
    gtav: {
        title: "GTA V (FiveM) Ecosystems",
        assets: [
            { type: 'image', src: 'assets/GTA V/main_better.webp' },
            { type: 'image', src: 'assets/GTA V/main.webp' },
            { type: 'image', src: 'assets/GTA V/image (1).webp' },
            { type: 'image', src: 'assets/GTA V/image (2).webp' },
            { type: 'image', src: 'assets/GTA V/image (3).webp' },
            { type: 'image', src: 'assets/GTA V/image (4).webp' },
            { type: 'image', src: 'assets/GTA V/image (5).webp' },
            { type: 'image', src: 'assets/GTA V/image (6).webp' },
            { type: 'image', src: 'assets/GTA V/image (7).webp' },
            { type: 'image', src: 'assets/GTA V/image (8).webp' },
            { type: 'image', src: 'assets/GTA V/image.webp' }
        ]
    },
    minecraft: {
        title: "Minecraft Technical Solutions",
        assets: [
            { type: 'image', src: 'assets/Minecraft/main.webp' },
            { type: 'image', src: 'assets/Minecraft/2026-05-25_12.31.44.webp' },
            { type: 'image', src: 'assets/Minecraft/image (9).webp' },
            { type: 'image', src: 'assets/Minecraft/image.webp' }
        ]
    },
    discord: {
        title: "Discord Growth Solutions",
        assets: [
            { type: 'image', src: 'assets/Growth/discord growth.png' }
        ]
    },
    portfolio: {
        title: "Portfolio Development",
        assets: [
            { type: 'image', src: 'assets/Web Development/Portfolio/Portfolio.png' }
        ]
    },
    ecommerce: {
        title: "E-Commerce Solutions",
        assets: [
            { type: 'image', src: 'assets/Web Development/E-Commerce/ecommerce-website-designs-2-1024x768.webp' }
        ]
    },
    webapp: {
        title: "Custom Web Applications",
        assets: [
            { type: 'image', src: 'assets/Web Development/Web App/images' }
        ]
    }
};

let currentGalleryKey = null;
let currentAssetIndex = 0;

window.openGallery = function(key) {
    currentGalleryKey = key;
    const data = galleryData[key];
    const modal = document.getElementById('gallery-modal');
    const display = document.getElementById('gallery-main-display');
    const thumbContainer = document.getElementById('gallery-thumbnails');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    
    thumbContainer.innerHTML = '';
    display.innerHTML = '';
    
    // SETUP GRID VIEW
    display.className = "w-full h-full block overflow-y-auto custom-scrollbar p-6 md:p-12 relative";
    thumbContainer.classList.add('hidden');
    if (prevBtn) prevBtn.classList.add('hidden');
    if (nextBtn) nextBtn.classList.add('hidden');
    
    const grid = document.createElement('div');
    grid.className = "grid grid-cols-2 lg:grid-cols-4 gap-4 w-full min-h-full bg-white/5 p-1";
    
    data.assets.forEach((asset, index) => {
        // Thumbnail bar items
        const thumb = document.createElement('div');
        thumb.className = `thumb-item`;
        thumb.id = `thumb-${index}`;
        if (asset.type === 'image') {
            thumb.innerHTML = `<img src="${asset.src}" class="w-full h-full object-cover">`;
        } else {
            thumb.innerHTML = `<div class="w-full h-full bg-[#222222] flex items-center justify-center"><i class="fas fa-play text-xs text-[#c5a47e]"></i></div>`;
        }
        thumb.onclick = () => {
            currentAssetIndex = index;
            updateGalleryUI();
        };
        thumbContainer.appendChild(thumb);

        // Grid items with separation lines (borders)
        const gridItem = document.createElement('div');
        gridItem.className = "aspect-video bg-black/60 border border-white/10 overflow-hidden cursor-pointer hover:border-[#c5a47e] transition-all duration-300 group relative";
        
        if (asset.type === 'image') {
            gridItem.innerHTML = `<img src="${asset.src}" class="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition duration-700">`;
        } else {
            gridItem.innerHTML = `
                <video src="${asset.src}#t=0.1" class="w-full h-full object-cover opacity-60 group-hover:opacity-100" muted playsinline></video>
                <div class="absolute inset-0 flex items-center justify-center">
                    <i class="fas fa-play text-xl text-white/50 group-hover:text-[#c5a47e] transition-colors"></i>
                </div>`;
        }
        
        gridItem.onclick = () => {
            currentAssetIndex = index;
            updateGalleryUI();
        };
        grid.appendChild(gridItem);
    });
    
    display.appendChild(grid);
    modal.classList.remove('hidden');
};

function updateGalleryUI() {
    const data = galleryData[currentGalleryKey];
    const asset = data.assets[currentAssetIndex];
    const display = document.getElementById('gallery-main-display');
    const thumbContainer = document.getElementById('gallery-thumbnails');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');

    // SWITCH TO BIG VIEW
    display.className = "w-full h-full flex items-center justify-center p-2 relative";
    thumbContainer.classList.remove('hidden');
    if (prevBtn) prevBtn.classList.remove('hidden');
    if (nextBtn) nextBtn.classList.remove('hidden');

    setMainAsset(asset);
    
    // Back button
    const backBtn = document.createElement('button');
    backBtn.className = "absolute top-4 left-4 z-[2200] px-4 py-2 bg-black/80 border border-white/10 text-[10px] font-black uppercase tracking-widest text-[#c5a47e] hover:text-white hover:border-[#c5a47e] transition";
    backBtn.innerHTML = '<i class="fas fa-th mr-2"></i> Grid Gallery';
    backBtn.onclick = (e) => {
        e.stopPropagation();
        openGallery(currentGalleryKey);
    };
    display.appendChild(backBtn);

    document.querySelectorAll('.thumb-item').forEach((t, i) => {
        t.classList.toggle('active', i === currentAssetIndex);
    });
    const activeThumb = document.getElementById(`thumb-${currentAssetIndex}`);
    if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
}

function setMainAsset(asset) {
    const display = document.getElementById('gallery-main-display');
    display.innerHTML = '';
    if (asset.type === 'image') {
        const img = document.createElement('img');
        img.src = asset.src;
        img.className = "max-w-full max-h-full object-contain animate-in fade-in zoom-in duration-500";
        display.appendChild(img);
    } else {
        const video = document.createElement('video');
        video.src = asset.src;
        video.controls = true;
        video.autoplay = true;
        video.muted = true;
        video.loop = true;
        video.className = "max-w-full max-h-full object-contain animate-in fade-in zoom-in duration-500";
        display.appendChild(video);
    }
}

window.closeGallery = function() {
    document.getElementById('gallery-modal').classList.add('hidden');
    document.getElementById('gallery-main-display').innerHTML = '';
};

window.changeAsset = function(direction) {
    const data = galleryData[currentGalleryKey];
    currentAssetIndex = (currentAssetIndex + direction + data.assets.length) % data.assets.length;
    updateGalleryUI();
};

window.toggleMobileMenu = function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
    menu.classList.toggle('flex');
};

window.handleMobileNav = function(index) {
    toggleMobileMenu();
    scrollToSlide(index);
};

window.showSpecializationView = function(viewId) {
    const views = [
        'specialization-main-view',
        'specialization-gamedev-view',
        'specialization-webdev-view',
        'specialization-growth-view'
    ];
    
    const header = document.getElementById('specialization-header');
    const targetView = document.getElementById(viewId);
    
    let currentView = null;
    views.forEach(id => {
        const v = document.getElementById(id);
        if (v && !v.classList.contains('hidden')) {
            currentView = v;
        }
    });
    
    if (currentView) {
        currentView.classList.add('opacity-0', 'pointer-events-none');
    }
    
    if (viewId !== 'specialization-main-view' && (!currentView || currentView.id === 'specialization-main-view')) {
        header.classList.add('opacity-0');
    }

    setTimeout(() => {
        views.forEach(id => {
            const v = document.getElementById(id);
            if (v) v.classList.add('hidden');
        });
        
        targetView.classList.remove('hidden');
        targetView.offsetHeight;
        
        if (viewId === 'specialization-main-view') {
            targetView.classList.remove('opacity-0', 'pointer-events-none');
            header.classList.remove('opacity-0');
            document.querySelectorAll('.stagger-item').forEach(item => item.classList.remove('active'));
        } else {
            targetView.classList.remove('opacity-0', 'pointer-events-none');
            document.querySelectorAll(`#${viewId} .stagger-item`).forEach(item => item.classList.add('active'));
        }
    }, 400);
};

window.drillDownGameDev = () => showSpecializationView('specialization-gamedev-view');
window.drillDownWebDev = () => showSpecializationView('specialization-webdev-view');
window.drillDownGrowth = () => showSpecializationView('specialization-growth-view');
window.drillDownMarketing = () => showSpecializationView('specialization-growth-view'); // Logic change as per user request to group growth
window.drillDownDiscord = () => showSpecializationView('specialization-growth-view'); // Logic change as per user request to group growth

window.resetSpecialization = function() {
    showSpecializationView('specialization-main-view');
};

window.toggleInfoModal = function() {
    const modal = document.getElementById('info-modal');
    modal.classList.toggle('active');
    
    if (modal.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
        container.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
        container.style.overflow = '';
    }
};

window.addEventListener('wheel', (e) => {
    if (window.innerWidth <= 768) return; 
    if (!document.getElementById('gallery-modal').classList.contains('hidden')) return;
    if (document.getElementById('info-modal').classList.contains('active')) return;
    
    e.preventDefault();
    if (isThrottled) return;
    const direction = e.deltaY > 0 ? 1 : -1;
    const currentIndex = Math.round(container.scrollLeft / window.innerWidth);
    const nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < dots.length) {
        scrollToSlide(nextIndex);
        isThrottled = true;
        setTimeout(() => { isThrottled = false; }, 400); 
    }
}, { passive: false });

function scrollToSlide(index) {
    container.scrollTo({ left: window.innerWidth * index, behavior: 'smooth' });
}

container.addEventListener('scroll', () => {
    const index = Math.round(container.scrollLeft / window.innerWidth);
    if (index !== 2) {
        resetSpecialization();
    }

    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    navLinks.forEach((link, i) => {
        link.classList.toggle('text-[#c5a47e]', i === index);
        link.classList.toggle('opacity-100', i === index);
        link.classList.toggle('opacity-40', i !== index);
    });
});

// INITIALIZE UI STATE
function initUI() {
    const initialIndex = 0;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === initialIndex));
    navLinks.forEach((link, i) => {
        link.classList.toggle('text-[#c5a47e]', i === initialIndex);
        link.classList.toggle('opacity-100', i === initialIndex);
        link.classList.toggle('opacity-40', i !== initialIndex);
    });
}
initUI();