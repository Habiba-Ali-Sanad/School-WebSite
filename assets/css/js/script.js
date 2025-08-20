// يمكن إضافة دوال عامة هنا للاستخدام في جميع الصفحات

/**
 * دالة لتحميل بيانات الطالب من الباكند
 * @param {string} studentId 
 * @returns {Promise} وعد ببيانات الطالب
 */
async function fetchStudentData(studentId) {
    // هذا مثال - سيتم استبداله بطلب AJAX حقيقي للباكند
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: studentId,
                name: 'أحمد محمد علي',
                // ... باقي البيانات كما في المثال السابق
            });
        }, 500);
    });
}

/**
 * دالة لعرض رسالة خطأ
 * @param {string} message 
 */
function showError(message) {
    alert(message);
}

// يمكن إضافة المزيد من الدوال المساعدة هنا// تأثيرات الظهور عند التمرير
function setupScrollAnimations() {
    const fadeSections = document.querySelectorAll('.fade-in-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });
    
    fadeSections.forEach(section => {
        observer.observe(section);
    });
}

// تأثيرات عند النقر
function setupClickAnimations() {
    document.querySelectorAll('.click-effect').forEach(button => {
        button.addEventListener('click', function() {
            this.classList.add('animate__animated', 'animate__pulse');
            setTimeout(() => {
                this.classList.remove('animate__animated', 'animate__pulse');
            }, 1000);
        });
    });
}

// تهيئة جميع التأثيرات
function initAnimations() {
    setupScrollAnimations();
    setupClickAnimations();
    
    // تأثيرات للعناصر المهمة
    document.querySelectorAll('.important-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.classList.add('animate__animated', 'animate__headShake');
        });
        
        item.addEventListener('mouseleave', function() {
            this.classList.remove('animate__animated', 'animate__headShake');
        });
    });
}

// استدعاء عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', initAnimations);