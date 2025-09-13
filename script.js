    // بيانات محتوى المربع المنبثق
    const modalContentData = {
        'about-us': {
            title: 'حول الشركة',
            content: 'نحن شركة متخصصة في بيع وتجميع أجهزة الكمبيوتر المخصصة للألعاب، ونسعى لتقديم أفضل المكونات بأفضل الأسعار.'
        },
        'terms': {
            title: 'الشروط والأحكام',
            content: 'تحكم هذه الشروط استخدامك للموقع وتضع القواعد التي يجب الالتزام بها.'
        },
        'warranty': {
            title: 'سياسة الضمان',
            content: 'نقدم ضماناً على جميع المنتجات ضد عيوب التصنيع لمدة سنة واحدة من تاريخ الشراء.'
        },
        'returns': {
            title: 'سياسة الاسترجاع',
            content: 'يمكن استرجاع المنتجات في حالتها الأصلية خلال 14 يوم من تاريخ الاستلام.'
        },
        'shipping': {
            title: 'سياسة الشحن',
            content: 'نقوم بالشحن إلى جميع أنحاء البلاد، وتختلف أوقات التسليم حسب الموقع.'
        },
        'tax': {
            title: 'شهادة السجل الضريبي',
            content: 'هذه هي شهادة السجل الضريبي لشركتنا، وهي دليل على امتثالنا للأنظمة والقوانين.'
        },
        'customer-service': {
            title: 'خدمة العملاء',
            content: 'فريق خدمة العملاء لدينا جاهز للإجابة على جميع استفساراتك ومساعدتك في أي وقت.'
        },
        'contact-us': {
            title: 'تواصل معنا',
            content: 'يمكنك التواصل معنا عبر النموذج في الأسفل أو عبر البريد الإلكتروني الموضح في صفحة التواصل.'
        },
        'suggestions': {
            title: 'للشكاوى والإقتراحات',
            content: 'نحن نقدر رأيك، يمكنك إرسال شكواك أو اقتراحاتك عبر النموذج، وسوف نأخذها بعين الاعتبار لتحسين خدماتنا.'
        }
    };

    // التحكم بالمربع المنبثق
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('close-modal');

    document.querySelectorAll('.modal-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('data-modal-target');
            const data = modalContentData[target];
            if (data) {
                modalTitle.textContent = data.title;
                modalContent.textContent = data.content;
                modal.classList.add('modal-show');
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('modal-show');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('modal-show');
        }
    });

    // التحكم بنموذج التواصل
    function submitForm() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name && email && message) {
            // هنا يمكن إضافة كود لإرسال البيانات إلى الخادم (مثلاً عبر fetch)
            // بما أن هذا مثال، سنقوم فقط بإظهار رسالة نجاح
            const formMessage = document.getElementById('formMessage');
            formMessage.textContent = 'تم إرسال رسالتك بنجاح!';
            formMessage.classList.remove('hidden', 'text-red-500');
            formMessage.classList.add('text-green-400');
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 3000);

            // مسح حقول النموذج
            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('message').value = '';
        } else {
            const formMessage = document.getElementById('formMessage');
            formMessage.textContent = 'الرجاء ملء جميع الحقول المطلوبة.';
            formMessage.classList.remove('hidden', 'text-green-400');
            formMessage.classList.add('text-red-500');
        }
    }

    // رسوم متحركة ثلاثية الأبعاد
    window.onload = function() {
        const canvas = document.getElementById('threeCanvas');
        let scene, camera, renderer, cube, sphere, light;
        let mouseX = 0, mouseY = 0;
        let targetX = 0, targetY = 0;

        function init() {
            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, 400);

            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            scene.add(ambientLight);
            light = new THREE.DirectionalLight(0xffffff, 1);
            light.position.set(5, 5, 5);
            scene.add(light);

            const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
            const cubeMaterial = new THREE.MeshPhongMaterial({ color: 0x3b82f6 });
            cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
            scene.add(cube);

            const sphereGeometry = new THREE.SphereGeometry(0.7, 32, 32);
            const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0xef4444 });
            sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
            sphere.position.set(2, 0, 0);
            scene.add(sphere);

            camera.position.z = 5;

            document.addEventListener('mousemove', onDocumentMouseMove, false);
            window.addEventListener('resize', onWindowResize, false);

            animate();
        }

        function onDocumentMouseMove(event) {
            mouseX = (event.clientX - window.innerWidth / 2);
            mouseY = (event.clientY - window.innerHeight / 2);
        }

        function onWindowResize() {
            camera.aspect = window.innerWidth / 400;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, 400);
        }

        function animate() {
            requestAnimationFrame(animate);

            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;

            cube.rotation.y += 0.005;
            sphere.rotation.x += 0.005;

            if (cube) {
                cube.rotation.y += 0.05 * (targetX - cube.rotation.y);
                cube.rotation.x += 0.05 * (targetY - cube.rotation.x);
            }

            renderer.render(scene, camera);
        }

        init();
    };