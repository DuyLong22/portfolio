const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');

// Sidebar elements //
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon')


const hoverSign = document.querySelector('.hover-sign');

const videoList =[video1, video2, video3];

videoList.forEach (function(video){
    video.addEventListener("mouseover", function(){
        video.play()
        hoverSign.classList.add("active")
    })
    video.addEventListener("mouseout", function(){
    video.pause();
    hoverSign.classList.remove("active")
})
})

// Sidebar elements //
menu.addEventListener("click", function(){
    sideBar.classList.remove("close-sidebar")
    sideBar.classList.add("open-sidebar")
});

closeIcon.addEventListener("click", function(){
    sideBar.classList.remove("open-sidebar");
    sideBar.classList.add("close-sidebar");
    
})

// Language Translation //
function setLanguage(lang) {
    localStorage.setItem("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.innerHTML = translations[lang][key];
    });

    // active flag
    document.querySelectorAll(".lang-flag").forEach(f => f.classList.remove("active"));
    document
        .querySelector(`.lang-flag[onclick*="${lang}"]`)
        ?.classList.add("active");
}

// ================================
// I18N TRANSLATIONS
// ================================
const translations = {
  en: {
    // ===== MENU =====
    About: "About",
    Skills: "Skills",
    Projects: "Projects",
    Home: "Home",

    // ===== HERO =====
    HeroTitle: "Software Engineer Portfolio",
    heroh1: "Building <span class='gradient'> Modern </span> Web <span class='gradient'> Applications</span>",
    hero_desc:
      "I am a final-year Software Engineering student with solid knowledge of Front-end and basic Back-end development. I focus on building complete, responsive, and scalable web applications.",
    herobutton: "Contact Me",

    // ===== ABOUT / INFO SECTION =====
    "info-section": "Hello, There👋",
    info_h1: "Hi, I'm Duy Long",
    info_p:
      "Final-year Software Engineering student with academic and personal project experience, strong front-end skills, and growing back-end expertise toward full-stack development.",

    info_h2: "Tech Stack",
    info_p2:
      "Front-end: HTML, CSS, JavaScript, responsive UI. Back-end: PHP / Node.js (basic), RESTful APIs, MySQL & MongoDB. Familiar with Git, Figma, and software development workflows.",

    info_h3: "Flexible with Time Zone & Work Location",
    info_p3:
      "Open to internship, fresher & remote opportunities.",

    info_h4: "My Passion for Coding",
    info_p4:
      "I’m passionate about building complete systems, from intuitive user interfaces to robust server-side logic, database design, and secure authentication. I love solving problems through code and turning ideas into reality. Programming is not just what I do—it’s what drives me to learn and grow every day.",

    // ===== PROJECTS =====
    "my-project": "My Projects 👨‍💻",

    "project1-title":
    "Logistics <span class='gradient'>Company</span> Website",
    "project1-desc":
    "A corporate website for a logistics company, providing service information, company profile, and transportation solutions.",

    "project2-title":
    "Modern <span class='gradient'>Portfolio</span> Website",
    "project2-desc":
    "A responsive personal portfolio showcasing my profile, projects, and skills.",

    "project3-title":
    "Online <span class='gradient'>Bus Ticket</span> Booking",
    "project3-desc":
    "A web-based bus ticket booking system with route selection, seat booking, and online payment features.",

    "project-button": "View Website",

    // ===== SKILLS =====
    "my-skills": "My Skills 💪",

    designer: "Front-end Developer <i class='bx bx-laptop'></i>",
    "designer-desc":
      "Build intuitive, responsive, and user-friendly interfaces using HTML, CSS, and JavaScript (React, Vue, or Angular). Focused on creating smooth user experiences and translating designs into real web applications.",

    coder: "Back-end Developer <i class='bx bx-code-block'></i>",
    "coder-desc":
      "Develop server-side logic, APIs, and databases to power applications. Skilled in Node.js, Python, Java, and PHP, with a focus on security, performance, and scalability.",

    // ===== CONTACT =====
    "contact-title": "Let's Connect 😊",
    "contact-desc":
      "If you are looking for a motivated final-year student with strong web fundamentals, feel free to contact me.",

    "full-name": "Full Name",
    "email-address": "Email Address",
    "your-message": "Your Message",
    "send-message": "Send Message"
  },

  vi: {
    // ===== MENU =====
    About: "Giới thiệu",
    Skills: "Kỹ năng",
    Projects: "Dự án",
    Home: "Trang chủ",

    // ===== HERO =====
    HeroTitle: "Portfolio Kỹ Sư Phần Mềm",
    heroh1:
      "Xây dựng <span class='gradient'>các ứng dụng </span> web <span class='gradient'> hiện đại </span>",
    hero_desc:
      "Tôi là sinh viên năm cuối ngành Kỹ sư Phần mềm với nền tảng vững về Front-end và kiến thức Back-end cơ bản. Tôi hướng tới xây dựng các ứng dụng web hoàn chỉnh, tối ưu và có khả năng mở rộng.",
    herobutton: "Liên hệ",

    // ===== ABOUT / INFO SECTION =====
    "info-section": "Xin chào 👋",
    info_h1: "Xin chào, tôi là Duy Long",
    info_p:
      "Tôi là sinh viên năm cuối ngành Kỹ thuật Phần mềm, có kinh nghiệm về dự án học tập và cá nhân, kỹ năng front-end vững chắc và đang phát triển chuyên môn về back-end hướng tới phát triển full-stack.",

    info_h2: "Công nghệ & Kỹ năng",
    info_p2:
      "Front-end: HTML, CSS, JavaScript, giao diện responsive. Back-end: PHP / Node.js (cơ bản), RESTful API, MySQL & MongoDB. Thành thạo Git, Figma và quy trình phát triển phần mềm.",

    info_h3: "Linh hoạt về múi giờ & địa điểm",
    info_p3:
      "Tôi sẵn sàng tiếp nhận các cơ hội thực tập, việc làm mới tốt nghiệp và làm việc từ xa.",

    info_h4: "Đam mê lập trình",
    info_p4:
      "Tôi đam mê xây dựng các hệ thống hoàn chỉnh, từ giao diện thân thiện đến xử lý phía máy chủ, thiết kế cơ sở dữ liệu và bảo mật đăng nhập. Tôi thích giải quyết vấn đề bằng code và biến ý tưởng thành sản phẩm thực tế. Với tôi, lập trình không chỉ là công việc mà còn là đam mê, là động lực để không ngừng học hỏi và phát triển mỗi ngày.",

    // ===== PROJECTS =====
    "my-project": "Dự án của tôi 👨‍💻",

    "project1-title":
    "Website <span class='gradient'>Công ty</span> Logistics",
    "project1-desc":
    "Trang web giới thiệu công ty logistics, cung cấp thông tin dịch vụ, hồ sơ doanh nghiệp và các giải pháp vận chuyển.",

    "project2-title":
    "Website <span class='gradient'>Portfolio</span> Hiện đại",
    "project2-desc":
    "Trang portfolio cá nhân chuẩn responsive, giới thiệu hồ sơ, dự án và kỹ năng của tôi.",

    "project3-title":
    "Website <span class='gradient'>Đặt vé xe</span> trực tuyến",
    "project3-desc":
    "Hệ thống đặt vé xe trực tuyến với chức năng chọn tuyến, chọn ghế và thanh toán online.",

    "project-button": "Xem website",

    // ===== SKILLS =====
    "my-skills": "Kỹ năng của tôi 💪",

    designer: "Lập trình Front-end <i class='bx bx-laptop'></i>",
    "designer-desc":
      "Xây dựng giao diện trực quan, responsive và thân thiện với người dùng bằng HTML, CSS và JavaScript (React, Vue hoặc Angular). Tập trung tạo trải nghiệm mượt mà và chuyển thiết kế thành ứng dụng web thực tế.",

    coder: "Lập trình Back-end <i class='bx bx-code-block'></i>",
    "coder-desc":
      "Phát triển logic phía server, API và cơ sở dữ liệu để vận hành ứng dụng. Thành thạo Node.js, Python, Java và PHP, với trọng tâm về bảo mật, hiệu suất và khả năng mở rộng.",

    // ===== CONTACT =====
    "contact-title": "Kết nối với tôi 😊",
    "contact-desc":
      "Nếu bạn đang tìm kiếm một sinh viên năm cuối có nền tảng web tốt và tinh thần học hỏi cao, hãy liên hệ với tôi.",

    "full-name": "Họ và tên",
    "email-address": "Email",
    "your-message": "Nội dung",
    "send-message": "Gửi tin nhắn"
  }
};

const savedLang = localStorage.getItem("lang") || "en";
setLanguage(savedLang);

// Email //
document.getElementById('sendBtn').addEventListener('click', function(e){
    e.preventDefault(); // Ngăn form reload

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(!fullName || !email || !message){
        alert("Please fill in all fields!");
        return;
    }

    const templateParams = {
        fullName: fullName,
        email: email,
        message: message
    };

    emailjs.send('service_3dheulc', 'template_e3v5hku', templateParams)
    .then(function(response) {
        alert("Message sent successfully!");
        // Xóa form
        document.getElementById('fullName').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    }, function(error) {
        alert("Failed to send message. Please try again.");
        console.log('FAILED...', error);
    });
});

