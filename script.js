// 移动端菜单切换
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// 导航栏滚动效果
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 移动端菜单点击后自动关闭
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 资源分类标签切换功能
const resourceTabs = document.querySelectorAll('.resource-tab');
const resourceCards = document.querySelectorAll('.resource-card');

resourceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // 移除所有标签的活跃状态
        resourceTabs.forEach(t => t.classList.remove('active'));
        // 添加当前标签的活跃状态
        tab.classList.add('active');
        
        const tabCategory = tab.getAttribute('data-tab');
        
        // 显示或隐藏资源卡片
        resourceCards.forEach(card => {
            if (tabCategory === 'all' || card.getAttribute('data-category') === tabCategory) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 论文项目悬停效果增强
const paperItems = document.querySelectorAll('#papers .paper-item');
paperItems.forEach(item => {
    item.classList.add('transition-all', 'duration-300', 'hover:opacity-90');
});

// 博客文章链接效果增强
const blogLinks = document.querySelectorAll('#blog a');
blogLinks.forEach(link => {
    link.classList.add('blog-link');
});

// 添加滚动动画效果
const animateOnScroll = () => {
    const elements = document.querySelectorAll('section');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// 初始化滚动动画
window.addEventListener('scroll', animateOnScroll);
animateOnScroll(); // 初始检查

// 资源卡片悬停效果增强
const resourceCardElements = document.querySelectorAll('.resource-card');
resourceCardElements.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // 减去导航栏高度
                behavior: 'smooth'
            });
        }
    });
});