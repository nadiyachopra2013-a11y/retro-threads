emailjs.init('kDBBBnVW_h5hKheZh');

function sendEmail() {
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const message = document.getElementById('message').value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields!!");
        return;
    }

    emailjs.send('service_j1h887o', 'template_un0spcb', {
        from_name: name,
        from_email: email,
        message: message,
        to_email: 'retrothreads1212@gmail.com'
    })
    .then(() => {
        alert('Email sent successfully!');
        document.getElementById('contactForm').reset();
    })
    .catch((error) => {
        alert('Failed to send email. Please try again.');
        console.log(error);
    });
}

function filterProducts() {
    const gender = document.getElementById('gender-filter').value.toLowerCase();
    const era = document.getElementById('era-filter').value.toLowerCase();
    const search = document.getElementById('search-bar').value.toLowerCase();

    document.querySelectorAll('.clothing-card').forEach(card => {
        const cardGender = card.getAttribute('data-gender').toLowerCase();
        const cardEra = card.getAttribute('data-era').toLowerCase();
        const cardName = card.querySelector('h3').textContent.toLowerCase();

        const matchGender = !gender || cardGender === gender;
        const matchEra = !era || cardEra === era;
        const matchSearch = !search || cardName.includes(search);

        card.classList.toggle('hidden', !(matchGender && matchEra && matchSearch));
    });
}