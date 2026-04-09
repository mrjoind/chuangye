// 工业设备企业官网 - JavaScript脚本
// 包含导航菜单、轮播、表单验证等功能

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化导航菜单
    initNavigation();
    
    // 初始化Banner轮播
    initBannerSlider();
    
    // 初始化产品分类标签
    initProductCategories();
    
    // 初始化案例筛选
    initCaseFilter();
    
    // 初始化联系表单验证
    initContactForm();
    
    // 初始化滚动动画
    initScrollAnimations();
});

// 导航菜单功能
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            // 切换菜单按钮样式
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (nav.classList.contains('active')) {
                    // 变成叉号
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                } else {
                    // 变回汉堡
                    span.style.transform = '';
                    span.style.opacity = '1';
                }
            });
        });
    }
    
    // 点击导航链接关闭菜单（移动端）
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                nav.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = '';
                    span.style.opacity = '1';
                });
            }
        });
    });
}

// Banner轮播功能
function initBannerSlider() {
    const bannerSlider = document.getElementById('bannerSlider');
    const bannerPrev = document.getElementById('bannerPrev');
    const bannerNext = document.getElementById('bannerNext');
    const bannerIndicators = document.getElementById('bannerIndicators');
    
    if (!bannerSlider) return;
    
    const bannerItems = bannerSlider.querySelectorAll('.banner-item');
    let currentIndex = 0;
    let autoPlayInterval;
    
    // 显示指定索引的轮播项
    function showSlide(index) {
        // 隐藏所有轮播项
        bannerItems.forEach(item => item.classList.remove('active'));
        // 隐藏所有指示器
        const indicators = bannerIndicators.querySelectorAll('button');
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // 显示当前轮播项
        bannerItems[index].classList.add('active');
        // 激活当前指示器
        indicators[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // 上一张
    function prevSlide() {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) {
            newIndex = bannerItems.length - 1;
        }
        showSlide(newIndex);
    }
    
    // 下一张
    function nextSlide() {
        let newIndex = currentIndex + 1;
        if (newIndex >= bannerItems.length) {
            newIndex = 0;
        }
        showSlide(newIndex);
    }
    
    // 自动播放
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    // 停止自动播放
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    // 绑定事件
    if (bannerPrev) {
        bannerPrev.addEventListener('click', function() {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        });
    }
    
    if (bannerNext) {
        bannerNext.addEventListener('click', function() {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        });
    }
    
    // 指示器点击事件
    const indicators = bannerIndicators.querySelectorAll('button');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });
    
    // 鼠标悬停时暂停自动播放
    bannerSlider.addEventListener('mouseenter', stopAutoPlay);
    bannerSlider.addEventListener('mouseleave', startAutoPlay);
    
    // 开始自动播放
    startAutoPlay();
}

// 产品分类标签功能
function initProductCategories() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    
    if (categoryTabs.length === 0) return;
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有标签的active类
            categoryTabs.forEach(t => t.classList.remove('active'));
            // 添加当前标签的active类
            this.classList.add('active');
            
            // 获取分类ID
            const categoryId = this.getAttribute('data-category');
            
            // 隐藏所有产品系列
            const productSections = document.querySelectorAll('.product-section');
            productSections.forEach(section => section.classList.remove('active'));
            
            // 显示对应产品系列
            const targetSection = document.getElementById(categoryId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

// 案例筛选功能
function initCaseFilter() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    if (filterTabs.length === 0) return;
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有标签的active类
            filterTabs.forEach(t => t.classList.remove('active'));
            // 添加当前标签的active类
            this.classList.add('active');
            
            // 获取筛选类别
            const filter = this.getAttribute('data-filter');
            
            // 获取所有案例卡片
            const caseCards = document.querySelectorAll('.case-card');
            
            caseCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 联系表单验证
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // 获取表单字段
        const name = document.getElementById('name');
        const phone = document.getElementById('phone');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        // 获取错误信息元素
        const nameError = document.getElementById('nameError');
        const phoneError = document.getElementById('phoneError');
        const emailError = document.getElementById('emailError');
        const subjectError = document.getElementById('subjectError');
        const messageError = document.getElementById('messageError');
        
        // 验证姓名
        if (!name.value.trim()) {
            showError(nameError, '请输入姓名');
            isValid = false;
        } else {
            hideError(nameError);
        }
        
        // 验证电话
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phone.value.trim()) {
            showError(phoneError, '请输入电话');
            isValid = false;
        } else if (!phoneRegex.test(phone.value)) {
            showError(phoneError, '请输入正确的手机号码');
            isValid = false;
        } else {
            hideError(phoneError);
        }
        
        // 验证邮箱（可选）
        if (email.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                showError(emailError, '请输入正确的邮箱地址');
                isValid = false;
            } else {
                hideError(emailError);
            }
        } else {
            hideError(emailError);
        }
        
        // 验证主题
        if (!subject.value.trim()) {
            showError(subjectError, '请输入主题');
            isValid = false;
        } else {
            hideError(subjectError);
        }
        
        // 验证留言内容
        if (!message.value.trim()) {
            showError(messageError, '请输入留言内容');
            isValid = false;
        } else {
            hideError(messageError);
        }
        
        // 如果验证通过
        if (isValid) {
            // 构建邮件内容
            const subject = `网站留言：${document.getElementById('subject').value}`;
            const body = `姓名：${document.getElementById('name').value}\n电话：${document.getElementById('phone').value}\n邮箱：${document.getElementById('email').value}\n留言内容：\n${document.getElementById('message').value}`;
            
            // 打开邮件客户端发送邮件
            window.location.href = `mailto:joind902@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // 重置表单
            setTimeout(() => {
                contactForm.reset();
            }, 1000);
        }
    });
    
    // 实时验证
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // 输入时隐藏错误信息
            const errorElement = document.getElementById(this.id + 'Error');
            if (errorElement) {
                hideError(errorElement);
            }
        });
    });
    
    // 验证单个字段
    function validateField(field) {
        const fieldName = field.id;
        const errorElement = document.getElementById(fieldName + 'Error');
        
        switch(fieldName) {
            case 'name':
                if (!field.value.trim()) {
                    showError(errorElement, '请输入姓名');
                } else {
                    hideError(errorElement);
                }
                break;
            case 'phone':
                const phoneRegex = /^1[3-9]\d{9}$/;
                if (!field.value.trim()) {
                    showError(errorElement, '请输入电话');
                } else if (!phoneRegex.test(field.value)) {
                    showError(errorElement, '请输入正确的手机号码');
                } else {
                    hideError(errorElement);
                }
                break;
            case 'email':
                if (field.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        showError(errorElement, '请输入正确的邮箱地址');
                    } else {
                        hideError(errorElement);
                    }
                } else {
                    hideError(errorElement);
                }
                break;
            case 'subject':
                if (!field.value.trim()) {
                    showError(errorElement, '请输入主题');
                } else {
                    hideError(errorElement);
                }
                break;
            case 'message':
                if (!field.value.trim()) {
                    showError(errorElement, '请输入留言内容');
                } else {
                    hideError(errorElement);
                }
                break;
        }
    }
    
    // 显示错误信息
    function showError(element, message) {
        if (element) {
            element.textContent = message;
            element.style.display = 'block';
        }
    }
    
    // 隐藏错误信息
    function hideError(element) {
        if (element) {
            element.textContent = '';
            element.style.display = 'none';
        }
    }
}

// 滚动动画功能
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.advantage-item, .product-item, .case-item, .honor-item, .production-item');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 窗口大小变化时的处理
window.addEventListener('resize', function() {
    const nav = document.getElementById('nav');
    const menuToggle = document.getElementById('menuToggle');
    
    if (window.innerWidth > 768) {
        // 在桌面端始终显示导航
        nav.classList.remove('active');
        if (menuToggle) {
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = '';
                span.style.opacity = '1';
            });
        }
    }
});

// 页面加载完成后的处理
window.addEventListener('load', function() {
    // 显示页面内容
    document.body.style.opacity = '1';
    
    // 初始化页面滚动位置
    window.scrollTo(0, 0);
});

// 防止表单重复提交
let isSubmitting = false;
document.addEventListener('submit', function(e) {
    if (isSubmitting) {
        e.preventDefault();
        return;
    }
    
    isSubmitting = true;
    setTimeout(() => {
        isSubmitting = false;
    }, 2000);
});