const API_KEY = 'demo_api_key_12345';

const input = document.getElementById('movieInput');
const button = document.getElementById('searchBtn');
const container = document.getElementById('moviesContainer');

button.addEventListener('click', () => {
  const inputText = input.value.trim();
  searchMovies(inputText);
});

input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const inputText = input.value.trim();
    searchMovies(inputText);
  }
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Backspace')
    if (input.value.length < 2) container.innerHTML = '';
});

const searchMovies = async (title) => {
  if (!title) {
    alert('Please enter movie name');
    return;
  }
  try {
    container.innerHTML = `
    <div class="movies-grid">
        ${Array(8)
          .fill()
          .map(
            () => `
            <div class="movie-card skeleton">
                <div class="skeleton-title"></div>
                <div class="skeleton-year"></div>
            </div>
            `
          )
          .join('')}
    </div>
    `;
    await delay(1000);
    const res = await fetch('/movies.json');
    const data = await res.json();
    const searchResult = findMovies(data.search, title);
    displayMovies(searchResult, title);
  } catch (error) {
    console.log(error);
  }
};

const findMovies = (list, title) => {
  return list.filter((item) =>
    item.Title.toLowerCase().includes(title.toLowerCase())
  );
};

const displayMovies = (data, title) => {
  const query = title || '';
  container.innerHTML = `
      <div class="movies-grid">
        ${data
          .map((movie) => {
            const highlightedTitle = movie.Title.replace(
              new RegExp(query, 'gi'),
              (match) => `<mark>${match}</mark>`
            );

            return `
              <div class="movie-card">
                <h3>${highlightedTitle}</h3>
                <p>${movie.Year}</p>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
};

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
