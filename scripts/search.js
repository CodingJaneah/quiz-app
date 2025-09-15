// Filter quiz cards based on search input
document.addEventListener('DOMContentLoaded', function() {
	const searchField = document.getElementById('search-field');
	if (!searchField) return;
	const quizSection = document.querySelector('.easy-level');
	if (!quizSection) return;
	const quizCards = quizSection.querySelectorAll('.easy1');

	searchField.addEventListener('input', function() {
		const query = this.value.toLowerCase();
		quizCards.forEach(card => {
			const text = card.textContent.toLowerCase();
			card.style.display = text.includes(query) ? '' : 'none';
		});
	});
});
