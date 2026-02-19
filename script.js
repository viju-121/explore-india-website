function searchPlaces() {
    let input = document.getElementById('searchInput').value.toUpperCase();
    let cards = document.querySelectorAll('#places .card');

    cards.forEach(card => {
        // Combine place name, description, and details
        let text = card.querySelector('h3').textContent.toUpperCase() +
                   " " + card.querySelector('p').textContent.toUpperCase() +
                   " " + card.querySelector('.details')?.textContent.toUpperCase();

        if (text.indexOf(input) > -1) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}
