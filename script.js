// Menunggu DOM siap
document.addEventListener('DOMContentLoaded', () => {

    // Mengambil elemen-elemen yang diperlukan
    const askForm = document.getElementById('ask-form');
    const questionInput = document.getElementById('question-input');
    const submitButton = document.getElementById('submit-button');
    const answerContainer = document.getElementById('answer-container');
    const actionMessage = document.getElementById('action-message');

    // Menambahkan event listener ke form
    askForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Mencegah form submit secara default

        const question = questionInput.value.trim();

        if (question) {
            // Jika ada pertanyaan, proses
            getAIAnswer(question);
        }
    });

    // Fungsi untuk simulasi pengambilan jawaban AI
    function getAIAnswer(question) {
        // Tampilkan status loading
        submitButton.disabled = true;
        submitButton.innerHTML = `<div class="spinner"></div> <span>Sedang memproses...</span>`;
        answerContainer.innerHTML = `
            <div class="text-center p-5 bg-gray-50 rounded-lg">
                <p class="text-gray-600">Bunda Khodijah sedang menyiapkan jawaban terbaik...</p>
            </div>
        `;
        actionMessage.textContent = '';

        // Simulasi waktu tunggu respons AI (2 detik)
        setTimeout(() => {
            // Jawaban tiruan
            const mockAnswer = `Tentu, Bunda bantu jawab ya. Untuk menstimulasi motorik halus anak usia 3 tahun, Anda bisa mengajaknya bermain play-dough, meronce manik-manik besar, atau berlatih menggunting kertas dengan gunting khusus anak. Ini adalah simulasi jawaban dari AI. Pertanyaan Anda: "${question}"`;

            // Tampilkan jawaban
            displayAnswer(mockAnswer);

            // Kembalikan tombol ke keadaan semula
            submitButton.disabled = false;
            submitButton.innerHTML = '<span>Tanya Sekarang</span>';
            questionInput.value = ''; // Kosongkan input
        }, 2000);
    }

    // Fungsi untuk menampilkan jawaban di UI
    function displayAnswer(answer) {
        answerContainer.innerHTML = `
            <div class="bg-teal-50 p-5 rounded-lg shadow-inner border border-teal-100">
                <h3 class="text-xl font-bold text-teal-800 mb-3">Jawaban dari Bunda Khodijah:</h3>
                <p class="text-gray-700 leading-relaxed">${answer}</p>

                <div class="flex flex-col sm:flex-row gap-3 mt-5">
                    <button id="save-button" class="btn btn-secondary flex-1">Simpan Jawaban</button>
                    <button id="share-button" class="btn btn-secondary flex-1">Bagikan</button>
                </div>
            </div>
        `;

        // Tambahkan event listener untuk tombol baru
        document.getElementById('save-button').addEventListener('click', handleSave);
        document.getElementById('share-button').addEventListener('click', handleShare);
    }

    // Fungsi untuk menangani klik 'Simpan Jawaban' (simulasi)
    function handleSave() {
        // Dilarang menggunakan alert(), jadi kita gunakan actionMessage
        actionMessage.textContent = 'Jawaban berhasil disimpan! (Simulasi)';
        // Hapus pesan setelah 3 detik
        setTimeout(() => { actionMessage.textContent = ''; }, 3000);
    }

    // Fungsi untuk menangani klik 'Bagikan' (simulasi)
    function handleShare() {
        // Dilarang menggunakan alert(), jadi kita gunakan actionMessage
        actionMessage.textContent = 'Menyiapkan untuk berbagi... (Simulasi)';
        // Hapus pesan setelah 3 detik
        setTimeout(() => { actionMessage.textContent = ''; }, 3000);
    }
});