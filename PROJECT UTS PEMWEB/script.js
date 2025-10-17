document.addEventListener('DOMContentLoaded', () => {
    const recipes = [
        {
            name: "Bebek Bumbu Hitam Madura",
            image: "Bebek bumbu hitam.jpg",
            history: "Bebek bumbu hitam adalah hidangan khas Madura, Jawa Timur. Hidangan ini menggunakan bebek sebagai bahan utama yang dimasak dengan bumbu hitam yang terbuat dari rempah-rempah seperti ketumbar, kemiri, dan gula aren. Rasanya pedas, manis, dan gurih, sering disajikan dengan sambal dan lalapan. Hidangan ini telah menjadi bagian dari kuliner Madura sejak lama.",
            ingredients: ["2 Ekor Bebek Besar", "1 Buah jeruk nipis", "1 Sdm asam rendam dengan 5 sdm air, ambil airnya", "Air untuk merebus, minyak untuk menumis"],
            instructions: "1. Cuci bersih bebek dan hatinya. Potong sesuai selera. Kucuri dengan jeruk nipis, diamkan 30 menit, bilas kembali. Siapkan bumbu halus dan larutkan asam dengan air, ambil airnya saja. 2. Tumis bumbu halus hingga harum dengan sedikit minyak. Masukkan daging bebek, aduk rata hingga berubah warna. Tambahkan air, garam, penyedap, gula, dan air asam. 3. Masak 40 menit hingga empuk dan air menyusut. Angkat dagingnya, sisakan bumbu. 4. Masak sisa bumbu hingga menghitam sambil diaduk perlahan. 5. Goreng daging bebek hingga kecoklatan, sajikan dengan bumbu hitam dan lalapan."
        },
        {
            name: "Sate Ayam",
            image: "sate.jpg",
            history: "Sate ayam berasal dari Indonesia, khususnya Jawa. Kata 'sate' berasal dari bahasa Jawa yang berarti tusuk. Hidangan ini terdiri dari potongan daging ayam yang ditusuk bambu dan dibakar, disajikan dengan bumbu kacang yang terbuat dari kacang tanah, cabai, dan rempah lainnya. Sate ayam sangat populer sebagai makanan jalanan dan hidangan pesta.",
            ingredients: ["500 gr daging ayam (fillet)", "Tusuk sate", "Bumbu kacang (kacang tanah, bawang putih, cabai, gula merah, air asam jawa)", "Kecap manis, jeruk limau, bawang merah iris"],
            instructions: "1. Potong dadu daging ayam, lumuri dengan sedikit bumbu. 2. Tusuk daging ke tusukan sate. 3. Bakar sate di atas arang hingga matang sambil diolesi kecap manis. 4. Sajikan dengan bumbu kacang, irisan bawang merah, dan perasan jeruk limau."
        },
        {
            name: "Nasi Goreng",
            image: "nasigoreng.jpg",
            history: "Nasi goreng adalah hidangan nasional Indonesia yang berasal dari zaman kolonial Belanda. Awalnya, nasi goreng dibuat untuk memanfaatkan sisa nasi yang tidak terpakai. Hidangan ini terdiri dari nasi yang digoreng dengan bumbu seperti bawang putih, bawang merah, cabai, dan kecap manis, sering ditambahkan telur, ayam, atau udang.",
            ingredients: ["2 piring nasi putih dingin", "2 butir telur", "100 gr ayam suwir atau udang", "Bumbu halus (bawang putih, bawang merah, cabai)", "Kecap manis, saus tiram, garam, merica", "Sayuran (sawi, kol)"],
            instructions: "1. Tumis bumbu halus hingga wangi. 2. Masukkan telur dan orak-arik. Tambahkan ayam/udang dan sayuran. 3. Masukkan nasi, aduk rata. 4. Bumbui dengan kecap manis, saus tiram, garam, dan merica. Masak hingga semua tercampur rata."
        },
        {
            name: "Gado-gado",
            image: "gadogado.jpg",
            history: "Gado-gado adalah salad sayuran khas Indonesia yang berasal dari Jakarta. Kata 'gado-gado' berarti 'campur-campur' dalam bahasa Betawi. Hidangan ini terdiri dari sayuran rebus seperti kangkung, tauge, dan kentang, disiram dengan saus kacang yang gurih. Gado-gado sering disajikan dengan lontong dan kerupuk.",
            ingredients: ["Sayuran rebus (kangkung, tauge, kacang panjang, kentang)", "Lontong/nasi", "Tahu dan tempe goreng", "Telur rebus", "Saus kacang", "Kerupuk"],
            instructions: "1. Tata semua sayuran rebus, lontong, tahu, tempe, dan telur di atas piring. 2. Siram dengan saus kacang. 3. Taburi bawang goreng dan sajikan dengan kerupuk."
        },
        {
            name: "Soto Ayam",
            image: "soto.jpg",
            history: "Soto ayam adalah sup ayam khas Indonesia yang berasal dari berbagai daerah seperti Solo dan Lamongan. Hidangan ini terdiri dari kaldu ayam yang kaya rempah, disajikan dengan suwiran ayam, soun, tauge, dan telur.",
            ingredients: ["1/2 ekor ayam", "2 liter air", "Bumbu halus (bawang merah, bawang putih, kemiri, kunyit, jahe)", "Serai, daun salam, daun jeruk", "Soun, tauge, seledri, bawang goreng, telur rebus"],
            instructions: "1. Rebus ayam hingga empuk, angkat dan suwir-suwir. 2. Tumis bumbu halus hingga harum, masukkan ke dalam kaldu. 3. Tambahkan serai, daun salam, dan daun jeruk. 4. Sajikan dengan pelengkap seperti soun, tauge, dan suwiran ayam."
        },
        {
            name: "Bakso",
            image: "bakso.jpg",
            history: "Bakso adalah hidangan bola daging yang berasal dari kuliner Tionghoa-Indonesia. Kata 'bakso' berasal dari bahasa Hokkien 'bak-so' yang berarti daging giling. Hidangan ini disajikan dengan kuah kaldu, mi, dan sayuran.",
            ingredients: ["250 gr daging sapi giling", "50 gr tepung tapioka", "Bawang putih, garam, merica", "Kuah kaldu sapi", "Mi kuning, bihun, sawi hijau", "Bawang goreng, seledri"],
            instructions: "1. Campur daging giling, tepung tapioka, dan bumbu hingga rata. Bentuk bola-bola. 2. Rebus hingga mengapung. 3. Sajikan dengan mi, bihun, sayuran, dan kuah kaldu panas."
        },
        {
            name: "Gudeg",
            image: "gudeg.jpg",
            history: "Gudeg adalah hidangan khas Yogyakarta yang berasal dari zaman Mataram. Terbuat dari nangka muda yang dimasak dengan santan dan gula aren hingga manis dan legit. Gudeg sering disajikan dengan ayam, telur, dan sambal krecek.",
            ingredients: ["1 kg nangka muda", "500 ml santan kental", "Gula aren", "Bumbu halus (bawang merah, bawang putih, kemiri, ketumbar)", "Daun salam, lengkuas, daun jati"],
            instructions: "1. Rebus nangka muda hingga empuk. 2. Masak dengan santan, bumbu halus, dan gula aren hingga meresap dan mengental. Sajikan dengan nasi dan lauk pelengkap."
        },
        {
            name: "Pempek",
            image: "pempek.jpg",
            history: "Pempek adalah hidangan khas Palembang yang terbuat dari ikan tenggiri dan sagu. Disajikan dengan cuko, saus cuka khas Palembang yang pedas asam manis.",
            ingredients: ["500 gr ikan tenggiri giling", "400 gr tepung sagu", "Air, garam", "Cuko: gula merah, air, cuka, bawang putih, cabai rawit, ebi"],
            instructions: "1. Campur ikan, air, dan garam. Tambah tepung sagu sedikit demi sedikit hingga kalis. 2. Bentuk, rebus hingga matang. 3. Goreng sebelum disajikan dan siram dengan cuko."
        },
        {
            name: "Opor Ayam",
            image: "opor.jpg",
            history: "Opor ayam adalah masakan ayam berkuah santan yang sering disajikan saat Lebaran. Asalnya dari Jawa, menggunakan bumbu kunyit, serai, dan santan kental.",
            ingredients: ["1 ekor ayam", "800 ml santan", "Bumbu halus (bawang merah, bawang putih, kemiri, kunyit, ketumbar)", "Serai, lengkuas, daun salam"],
            instructions: "1. Tumis bumbu halus hingga harum. 2. Masukkan ayam, aduk hingga berubah warna. 3. Tambahkan santan, masak hingga ayam empuk dan kuah mengental."
        },
        {
            name: "Sayur Asem",
            image: "sayurasem.jpg",
            history: "Sayur asem adalah sup sayuran khas Jawa Barat dengan cita rasa asam segar dari asam jawa. Biasanya disajikan dengan nasi, ikan asin, dan sambal terasi.",
            ingredients: ["Jagung manis, labu siam, melinjo, kacang panjang, daun melinjo", "Air", "Bumbu halus (bawang merah, cabai, terasi)", "Asam jawa, lengkuas, daun salam, gula merah"],
            instructions: "1. Rebus jagung dan melinjo hingga setengah matang. 2. Masukkan bumbu, asam jawa, dan sayuran lainnya. 3. Masak hingga sayur matang sempurna."
        }
    ];

    const recipeList = document.getElementById('recipe-list');
    const detailSection = document.getElementById('recipe-detail');
    const backButton = document.getElementById('back-button');

    // ==== TAMPILKAN SEMUA KARTU RESEP ====
    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <h3>${recipe.name}</h3>
        `;
        card.addEventListener('click', () => showRecipeDetail(recipe));
        recipeList.appendChild(card);
    });

    // ==== FUNGSI TAMPILKAN DETAIL ====
    function showRecipeDetail(recipe) {
        recipeList.style.display = 'none';
        detailSection.classList.remove('hidden');

        document.getElementById('detail-title').textContent = recipe.name;
        document.getElementById('detail-image').src = recipe.image;
        document.getElementById('detail-history').textContent = recipe.history;

        const ingredientsList = document.getElementById('detail-ingredients');
        ingredientsList.innerHTML = '';
        recipe.ingredients.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ingredientsList.appendChild(li);
        });

        const steps = recipe.instructions.split(/\d+\./).filter(Boolean);
        document.getElementById('detail-instructions').innerHTML =
            steps.map((s, i) => `<p><strong>${i + 1}.</strong> ${s.trim()}</p>`).join('');
    }

    // ==== TOMBOL KEMBALI ====
    backButton.addEventListener('click', () => {
        detailSection.classList.add('hidden');
        recipeList.style.display = 'grid';
    });

    // ==== DARK MODE ====
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const html = document.documentElement;

    if (localStorage.getItem('darkMode') === 'enabled') {
        html.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️ Light Mode';
    }

    darkModeToggle.addEventListener('click', () => {
        html.classList.toggle('dark-mode');
        if (html.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.textContent = '☀️ Light Mode';
        } else {
            localStorage.removeItem('darkMode');
            darkModeToggle.textContent = '🌙 Dark Mode';
        }
    });
});
