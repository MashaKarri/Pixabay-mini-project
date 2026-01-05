const searchForm = document.querySelector(".search-form");
const galleryList = document.querySelector(".gallery");
const loadBtn = document.querySelector(".load-btn");

const API_KEY = "53845698-f250b2b7bdd1c371dc84d74dd";
const PER_PAGE = 12;

let page = 1;
let searchText = "";

const getPhotos = async () => {
  try {
    const response = await fetch(
      `https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${searchText}&page=${page}&per_page=${PER_PAGE}&key=${API_KEY}`
    );
    const data = await response.json();
    return data.hits;
  } catch (error) {
    console.log(error);
    return [];
  }
};

async function drawPhotos(data = []) {
  try {
    const newPhoto = data
      .map(
        ({ webformatURL, tags, likes, views, comments, downloads }) => `
        <li class="list-item">
          <div class="photo-card">
            <img src="${webformatURL}" alt="${tags}" />
            <div class="stats">
              <p class="stats-item">
                <i class="material-icons">thumb_up</i>
                ${likes}
              </p>
              <p class="stats-item">
                <i class="material-icons">visibility</i>
                ${views}
              </p>
              <p class="stats-item">
                <i class="material-icons">comment</i>
                ${comments}
              </p>
              <p class="stats-item">
                <i class="material-icons">cloud_download</i>
                ${downloads}
              </p>
            </div>
          </div>
        </li>
      `
      )
      .join("");

    galleryList.insertAdjacentHTML("beforeend", newPhoto);
  } catch (error) {
    console.log(error);
  }
}

searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  searchText = e.target.elements.query.value.trim();
  if (!searchText) return;

  page = 1;
  galleryList.innerHTML = "";
  loadBtn.style.display = "none";

  const photos = await getPhotos();

  if (!photos.length) {
    galleryList.innerHTML = '<p class="no-result">Nothing found</p>';
    e.target.reset();
    return;
  }

  await drawPhotos(photos);

  if (photos.length === PER_PAGE) {
    loadBtn.style.display = "block";
  }

  e.target.reset();
});

loadBtn.addEventListener("click", async () => {
  page += 1;
  const photos = await getPhotos();
  await drawPhotos(photos);

  const lastElement = galleryList.lastElementChild;
  if (lastElement) {
    lastElement.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }

  if (photos.length < PER_PAGE) {
    loadBtn.style.display = "none";
  }
});
