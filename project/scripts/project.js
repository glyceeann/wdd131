// places list
const places = [
  { id: 1, name: `King Abdullah Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A big green park with a lake, fountains, and walking paths. Perfect for a free Friday with kids.`, image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70&auto=format&fit=crop`, alt: `Green park with trees and path` },
  { id: 2, name: `National Museum of Saudi Arabia`, type: `Museum`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `Learn the history of Saudi Arabia through interactive exhibits. Great indoor option when it is too hot outside.`, image: `https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=70&auto=format&fit=crop`, alt: `Museum building` },
  { id: 3, name: `Al Faisaliah Tower - Observation Deck`, type: `Fun`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `Go up for a view of Riyadh from Al Faisaliah Tower. Different from Kingdom Centre, with its own glass globe and cafe.`, image: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=70&auto=format&fit=crop`, alt: `City skyline from a tower` },
  { id: 4, name: `Boulevard World`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A fun zone with shows, games, food from many countries, and activities for the whole family.`, image: `https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=70&auto=format&fit=crop`, alt: `Colorful festival lights at night` },
  { id: 5, name: `Wadi Hanifah`, type: `Park`, indoorOutdoor: `Outdoor`, area: `West Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A long valley with walking trails and picnic areas. Best for a peaceful, free morning.`, image: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=70&auto=format&fit=crop`, alt: `Valley with trees and walking trail` },
  { id: 6, name: `Masmak Fortress`, type: `Museum`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A historic mud-brick fortress in old Riyadh. A quick, free stop to learn local history.`, image: `https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800&q=70&auto=format&fit=crop`, alt: `Desert fortress` },
  { id: 7, name: `Riyadh Park Mall - Play Area`, type: `Mall`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with an indoor play area for kids, plus shops and food. Perfect when it is too hot to stay outside.`, image: `https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800&q=70&auto=format&fit=crop`, alt: `Indoor mall with shops` },
  { id: 8, name: `King Salman Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A large new park with green lawns, play areas, and paths for walking and cycling.`, image: `https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=70&auto=format&fit=crop`, alt: `Large park with green lawn` },
  { id: 9, name: `Riyadh Zoo`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A big zoo with animals from around the world. Great for kids, and easy to walk around in the morning.`, image: `https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=800&q=70&auto=format&fit=crop`, alt: `Zoo with animals and trees` },
  { id: 10, name: `Salam Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A calm park in the middle of Riyadh with a lake, boats, and picnic spots. Good for a free family afternoon.`, image: `https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=70&auto=format&fit=crop`, alt: `Park lake with mountain view` },
  { id: 11, name: `King Abdulaziz Public Library`, type: `Museum`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A quiet library in Riyadh with books, exhibits, and reading areas. Good for a calm, free afternoon.`, image: `https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=70&auto=format&fit=crop`, alt: `Library with bookshelves` },
  { id: 12, name: `Riyadh Gallery Mall - Play Area`, type: `Mall`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and an indoor play area for kids. Good choice when it is too hot outside.`, image: `https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=70&auto=format&fit=crop`, alt: `Shopping mall interior` },
  { id: 13, name: `Kingdom Centre - Sky Bridge`, type: `Fun`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `Go up to the Sky Bridge for a view of the whole city. Fun for families and first-time visitors.`, image: `https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&q=70&auto=format&fit=crop`, alt: `City tower view` },
  { id: 14, name: `Diplomatic Quarter Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `West Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A quiet park with walking paths, trees, and playgrounds. Good for a peaceful morning walk with kids.`, image: `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=70&auto=format&fit=crop`, alt: `Park with fog and trees` },
  { id: 15, name: `Riyadh Front - Food Area`, type: `Food`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `An open area with many restaurants and cafes. Good for a family dinner after a long day.`, image: `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=70&auto=format&fit=crop`, alt: `Food plates on a table` },
  { id: 16, name: `Souq Al Zal`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `An old market with clothes, gifts, and local snacks. Free to walk around, fun to explore with family.`, image: `https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=70&auto=format&fit=crop`, alt: `Market with shopping bags` },
  { id: 17, name: `Al Nakheel Mall - Play Area`, type: `Mall`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and an indoor play area for kids. Good for a cool afternoon when it is too hot outside.`, image: `https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=70&auto=format&fit=crop`, alt: `Clothing store inside mall` },
  { id: 18, name: `King Abdullah Financial District - KAFD`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A modern area with tall buildings, walkways, and open spaces. Free to walk around, and great for photos at night.`, image: `https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=70&auto=format&fit=crop`, alt: `Modern city buildings` },
  { id: 19, name: `Al Rajhi Grand Mosque Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A clean park with green lawns and walking paths near the mosque. Good for a quiet, free family walk.`, image: `https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=70&auto=format&fit=crop`, alt: `Green field with trees` },
  { id: 20, name: `Al Andalus Food Street`, type: `Food`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A food street in Al Andalus with grills, cafes, and family seating. Not a mall food court, more of an outdoor street vibe.`, image: `https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=70&auto=format&fit=crop`, alt: `Grilled food on a street` },
  { id: 21, name: `King Abdulaziz Historical Center`, type: `Museum`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A historic area with museums, gardens, and old buildings. Good for a free walk and learning local history.`, image: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=70&auto=format&fit=crop`, alt: `Historic mountain landscape` },
  { id: 22, name: `Al Faisaliah Mall`, type: `Mall`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and a play area for kids. Good for a cool indoor afternoon.`, image: `https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=70&auto=format&fit=crop`, alt: `Shop inside a mall` },
  { id: 23, name: `Al Olaya Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A small park in Olaya with green lawns and paths. Good for a quick free walk with kids.`, image: `https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=70&auto=format&fit=crop`, alt: `Park with mountain at night` },
  { id: 24, name: `Riyadh Season - Boulevard City`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A big fun zone with shows, games, and food. Best to go in the evening with family or friends.`, image: `https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=70&auto=format&fit=crop`, alt: `Festival lights and crowd` },
  { id: 25, name: `Granada Mall - Play Area`, type: `Mall`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and an indoor play area. Good when it is too hot to stay outside.`, image: `https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=70&auto=format&fit=crop`, alt: `Mall with escalators` },
  { id: 26, name: `Wadi Namar`, type: `Park`, indoorOutdoor: `Outdoor`, area: `West Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A valley with a lake, walking paths, and picnic spots. Great for a free morning with family.`, image: `https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=70&auto=format&fit=crop`, alt: `Valley with lake and walk` },
  { id: 27, name: `Al Murabba Palace`, type: `Museum`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `An old palace with gardens and exhibits. A quick, free stop to learn local history.`, image: `https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&q=70&auto=format&fit=crop`, alt: `Old building with sunlight` },
  { id: 28, name: `The View Mall`, type: `Mall`, indoorOutdoor: `Indoor`, area: `West Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, cafes, and a play area for kids. Good for a cool indoor day.`, image: `https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&q=70&auto=format&fit=crop`, alt: `Shop counter inside mall` },
  { id: 29, name: `Al Wadi Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A neighborhood park in Al Wadi with picnic lawns and a playground. Good for a free family picnic, not a big tourist park.`, image: `https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=70&auto=format&fit=crop`, alt: `Park picnic with family` },
  { id: 30, name: `Al Olaya Fresh Market`, type: `Food`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A fresh market in Olaya with vegetables, fruits, and local snacks. You can walk around, taste, and buy.`, image: `https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=70&auto=format&fit=crop`, alt: `Fresh market with vegetables and stalls` },
  { id: 31, name: `Saqr Al Jazeera Aviation Museum`, type: `Museum`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A museum with old planes and aviation history. Fun for kids who love planes.`, image: `https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=70&auto=format&fit=crop`, alt: `Airplane in the sky` },
  { id: 32, name: `Al Yasmin Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A neighborhood park with playgrounds and walking paths. Good for a free evening with kids.`, image: `https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=70&auto=format&fit=crop`, alt: `Park with boat on lake` },
  { id: 33, name: `Riyadh Winter Wonderland`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `North Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A fun zone with rides, games, and shows. Best to go in the evening with family.`, image: `https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=70&auto=format&fit=crop`, alt: `Fun fair at night` },
  { id: 34, name: `Al Qasr Mall`, type: `Mall`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and a play area for kids. Good for a cool indoor day.`, image: `https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=70&auto=format&fit=crop`, alt: `Mall entrance` },
  { id: 35, name: `King Saud University Botanical Garden`, type: `Park`, indoorOutdoor: `Outdoor`, area: `West Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A garden with plants, paths, and quiet spots. Good for a free, calm morning walk.`, image: `https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=70&auto=format&fit=crop`, alt: `Garden with plants` },
  { id: 36, name: `Al Murabba Cultural Event Space`, type: `Museum`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A cultural event space in Al Murabba with lights, shows, and local art. More modern than a history museum.`, image: `https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&q=70&auto=format&fit=crop`, alt: `Cultural event with lights` },
  { id: 37, name: `Al Tahlia Food Street`, type: `Food`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A street with many cafes and restaurants. Good for a family dinner or coffee walk.`, image: `https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=70&auto=format&fit=crop`, alt: `Cafe with tables` },
  { id: 38, name: `Al Hokair Land`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `An amusement park with rides and games for kids. Good for a fun family day.`, image: `https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=800&q=70&auto=format&fit=crop`, alt: `Amusement park ride` },
  { id: 39, name: `Al Malaz Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A park with green lawns, playgrounds, and paths. Good for a free family afternoon.`, image: `https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=70&auto=format&fit=crop`, alt: `Park landscape view` },
  { id: 40, name: `Riyadh Avenue Mall`, type: `Mall`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and a play area for kids. Good for a cool indoor day.`, image: `https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&q=70&auto=format&fit=crop`, alt: `Clothing shop in mall` },
  { id: 41, name: `Wadi Laban`, type: `Park`, indoorOutdoor: `Outdoor`, area: `West Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A valley with walking paths and picnic spots. Good for a free morning with family.`, image: `https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=70&auto=format&fit=crop`, alt: `Valley road and view` },
  { id: 42, name: `Al Malaz Neighborhood Walk`, type: `Museum`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A quiet neighborhood walk in Al Malaz with houses, small shops, and local stories. Smaller and more personal than the big museums.`, image: `https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=70&auto=format&fit=crop`, alt: `House in a neighborhood` },
  { id: 43, name: `Al Nakheel Food Court`, type: `Food`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A food court with many choices for the whole family. Good for a quick indoor dinner.`, image: `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=70&auto=format&fit=crop`, alt: `Food court with tables` },
  { id: 44, name: `Sparky's - Al Nakheel Mall`, type: `Fun`, indoorOutdoor: `Indoor`, area: `North Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `An indoor play zone with games and rides for kids. Perfect when it is too hot outside.`, image: `https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=70&auto=format&fit=crop`, alt: `Indoor play area` },
  { id: 45, name: `Al Salam Park - West`, type: `Park`, indoorOutdoor: `Outdoor`, area: `West Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A park with green lawns, playgrounds, and paths. Good for a free family evening.`, image: `https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=70&auto=format&fit=crop`, alt: `Park cafe with outdoor tables` },
  { id: 46, name: `Al Batha Market`, type: `Fun`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A busy market with clothes, gifts, and snacks. Free to walk around, fun to explore.`, image: `https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=70&auto=format&fit=crop`, alt: `Market with fresh vegetables and stalls` },
  { id: 47, name: `King Fahd National Library Park`, type: `Park`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Free`, costType: `Free`, familyFriendly: true, description: `A park with green lawns and paths near the library. Good for a quiet, free walk.`, image: `https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=70&auto=format&fit=crop`, alt: `Library building with garden` },
  { id: 48, name: `Al Olaya Food Street`, type: `Food`, indoorOutdoor: `Outdoor`, area: `Central Riyadh`, budget: `Medium`, costType: `Paid`, familyFriendly: true, description: `A street with cafes and restaurants in Olaya. Good for a family dinner or coffee walk.`, image: `https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=70&auto=format&fit=crop`, alt: `Cafe storefront` },
  { id: 49, name: `Riyadh Cinema - Al Malaz`, type: `Fun`, indoorOutdoor: `Indoor`, area: `Central Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `An indoor cinema in Riyadh for watching movies with family or friends. A cool indoor choice when it is too hot outside.`, image: `https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=70&auto=format&fit=crop`, alt: `Cinema seats` },
  { id: 50, name: `Al Yamamah Mall`, type: `Mall`, indoorOutdoor: `Indoor`, area: `West Riyadh`, budget: `Low`, costType: `Paid`, familyFriendly: true, description: `A mall with shops, food, and a play area for kids. Good for a cool indoor day.`, image: `https://images.unsplash.com/photo-1555529771-835f59fc5efe?w=800&q=70&auto=format&fit=crop`, alt: `Mall with people walking` }
];

// favorites from local storage
let favorites = JSON.parse(localStorage.getItem(`riyadhFavorites`)) || [];

// save favorites
function saveFavorites() {
  localStorage.setItem(`riyadhFavorites`, JSON.stringify(favorites));
}

// check if saved
function isFavorite(id) {
  return favorites.includes(id);
}

// add or remove favorite
function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites = favorites.filter((favId) => favId !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites();
  renderPlaces();
  renderFeatured();
  updateFavCount();
}

// make one card
function getPlaceCard(place) {
  const favLabel = isFavorite(place.id) ? `♥ Saved` : `♡ Save to Favorites`;
  const favClass = isFavorite(place.id) ? `fav-btn saved` : `fav-btn`;
  const familyLabel = place.familyFriendly ? `Family-Friendly` : `Adults`;
  return `
    <article class="card">
      <img src="${place.image}" alt="${place.alt}" loading="lazy" width="800" height="200">
      <h3>${place.name}</h3>
      <span class="badge">${place.type}</span>
      <span class="badge">${place.indoorOutdoor}</span>
      <span class="badge">${place.area}</span>
      <span class="badge">${place.costType}</span>
      <span class="badge">${familyLabel}</span>
      <p>${place.description}</p>
      <button type="button" class="${favClass}" data-id="${place.id}">${favLabel}</button>
    </article>
  `;
}

// show places with filters
function renderPlaces() {
  const container = document.querySelector(`#placesContainer`);
  if (!container) return;

  const searchText = document.querySelector(`#searchInput`).value.toLowerCase();
  const typeValue = document.querySelector(`#typeFilter`).value;
  const indoorValue = document.querySelector(`#indoorFilter`).value;
  const areaValue = document.querySelector(`#areaFilter`).value;
  const budgetValue = document.querySelector(`#budgetFilter`).value;
  const familyOnly = document.querySelector(`#familyOnly`).checked;
  const favoritesOnly = document.querySelector(`#favoritesOnly`).checked;

  let filtered = places.filter((place) => {
    if (typeValue !== `all` && place.type !== typeValue) return false;
    if (indoorValue !== `all` && place.indoorOutdoor !== indoorValue) return false;
    if (areaValue !== `all` && place.area !== areaValue) return false;
    if (budgetValue !== `all` && place.costType !== budgetValue) return false;
    if (familyOnly && !place.familyFriendly) return false;
    if (favoritesOnly && !isFavorite(place.id)) return false;
    if (searchText && !place.name.toLowerCase().includes(searchText) && !place.description.toLowerCase().includes(searchText)) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = ``;
    document.querySelector(`#noResults`).textContent = `No places found. Try a different filter.`;
  } else {
    document.querySelector(`#noResults`).textContent = ``;
    container.innerHTML = filtered.map((place) => getPlaceCard(place)).join(``);
  }

  document.querySelector(`#resultCount`).textContent = `Showing ${filtered.length} of ${places.length} places. Favorites saved: ${favorites.length}`;

  container.querySelectorAll(`.fav-btn`).forEach((btn) => {
    btn.addEventListener(`click`, () => {
      toggleFavorite(Number(btn.dataset.id));
    });
  });
}

// first 3 places for home
function renderFeatured() {
  const featured = document.querySelector(`#featuredPlaces`);
  if (!featured) return;
  const topThree = places.slice(0, 3);
  featured.innerHTML = topThree.map((place) => getPlaceCard(place)).join(``);
  featured.querySelectorAll(`.fav-btn`).forEach((btn) => {
    btn.addEventListener(`click`, () => {
      toggleFavorite(Number(btn.dataset.id));
    });
  });
}

// update fav count
function updateFavCount() {
  const countEl = document.querySelector(`#favCountHome`);
  if (countEl) countEl.textContent = favorites.length;
}

// build plan from form
function buildPlan(event) {
  event.preventDefault();

  // date must be after today
  const dateValue = document.querySelector(`#weekendDate`).value;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const pickedDate = new Date(dateValue + `T00:00:00`);
  if (!dateValue || pickedDate <= today) {
    document.querySelector(`#planResult`).innerHTML = `
      <div class="plan-result">
        <p><strong>Please choose a date after today.</strong> You can't plan a weekend in the past.</p>
      </div>`;
    return;
  }

  const name = document.querySelector(`#visitorName`).value.trim();
  const date = dateValue;
  const group = document.querySelector(`#groupSize`).value;
  const budget = document.querySelector(`#budget`).value;
  const indoorOutdoor = document.querySelector(`input[name=indoorOutdoor]:checked`).value;
  const notes = document.querySelector(`#notes`).value.trim();
  const interests = Array.from(document.querySelectorAll(`input[name=interests]:checked`)).map((box) => box.value);

  if (interests.length === 0) {
    document.querySelector(`#planResult`).innerHTML = `<p><strong>Please choose at least one type you enjoy.</strong></p>`;
    return;
  }

  let matching = places.filter((place) => interests.includes(place.type));
  if (budget === `Free`) {
    matching = matching.filter((place) => place.costType === `Free`);
  }
  if (indoorOutdoor !== `Any`) {
    matching = matching.filter((place) => place.indoorOutdoor === indoorOutdoor);
  }
  if (group === `Family with kids` || group === `Large family`) {
    matching = matching.filter((place) => place.familyFriendly);
  }

  const friday = matching[0] ? matching[0].name : `King Abdullah Park - a calm park day`;
  const saturday = matching[1] ? matching[1].name : `Wadi Hanifah - a relaxing walk`;

  let tip = ``;
  if (budget === `Free`) {
    tip = `Tip: All your picks are free, so bring snacks and water and enjoy!`;
  } else if (indoorOutdoor === `Indoor`) {
    tip = `Tip: Since you want indoors, start early to avoid crowds and enjoy the air-conditioning.`;
  } else {
    tip = `Tip: You have room for one nice dinner - Al Andalus Food Street is a great pick.`;
  }

  const plan = { name, date, group, budget, indoorOutdoor, interests, friday, saturday, notes };
  localStorage.setItem(`riyadhWeekendPlan`, JSON.stringify(plan));

  document.querySelector(`#planResult`).innerHTML = `
    <div class="plan-result">
      <h2>Your Weekend Plan, ${name}!</h2>
      <p><strong>Date:</strong> ${date || `Your weekend`}</p>
      <p><strong>Group:</strong> ${group}</p>
      <p><strong>Budget:</strong> ${budget}</p>
      <p><strong>Indoor / Outdoor:</strong> ${indoorOutdoor}</p>
      <p><strong>Types you like:</strong> ${interests.join(`, `)}</p>
      <h3>Friday</h3>
      <p>Morning: ${friday}</p>
      <p>Evening: Walk, photos, and a light dinner.</p>
      <h3>Saturday</h3>
      <p>Morning: ${saturday}</p>
      <p>Evening: Rest at home and share your photos.</p>
      <p>${tip}</p>
      ${notes ? `<p><strong>Your note:</strong> ${notes}</p>` : ``}
      <p>Your plan is saved! Come back anytime.</p>
    </div>
  `;

  showSavedPlan();
}

// show saved plan
function showSavedPlan() {
  const savedText = document.querySelector(`#savedPlanText`);
  if (!savedText) return;
  const saved = JSON.parse(localStorage.getItem(`riyadhWeekendPlan`));
  if (!saved) {
    savedText.textContent = `No saved plan yet. Build one above.`;
    return;
  }
  savedText.textContent = `${saved.name} - ${saved.date} - ${saved.group} - Budget: ${saved.budget} - ${saved.indoorOutdoor} - Friday: ${saved.friday} - Saturday: ${saved.saturday}`;
}

// setup page
function setupPage() {
  const yearEl = document.querySelector(`#currentyear`);
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const modEl = document.querySelector(`#lastModified`);
  if (modEl) modEl.textContent = document.lastModified;

  // hamburger menu - mobile only
  const menuBtn = document.querySelector(`#menuBtn`);
  const mainNav = document.querySelector(`#mainNav`);
  if (menuBtn && mainNav) {
    menuBtn.addEventListener(`click`, () => {
      mainNav.classList.toggle(`open`);
      const isOpen = mainNav.classList.contains(`open`);
      menuBtn.textContent = isOpen ? `✕ Close` : `☰ Menu`;
      menuBtn.setAttribute(`aria-expanded`, `${isOpen}`);
    });
  }

  // stop past dates
  const dateInput = document.querySelector(`#weekendDate`);
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, `0`);
    const dd = String(tomorrow.getDate()).padStart(2, `0`);
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  updateFavCount();
  renderFeatured();

  const searchInput = document.querySelector(`#searchInput`);
  if (searchInput) {
    renderPlaces();
    [`searchInput`, `typeFilter`, `indoorFilter`, `areaFilter`, `budgetFilter`, `familyOnly`, `favoritesOnly`].forEach((id) => {
      const el = document.querySelector(`#${id}`);
      el.addEventListener(`input`, renderPlaces);
      el.addEventListener(`change`, renderPlaces);
    });
  }

  const planForm = document.querySelector(`#planForm`);
  if (planForm) {
    planForm.addEventListener(`submit`, buildPlan);
    showSavedPlan();
    const clearBtn = document.querySelector(`#clearPlanBtn`);
    clearBtn.addEventListener(`click`, () => {
      localStorage.removeItem(`riyadhWeekendPlan`);
      document.querySelector(`#planResult`).innerHTML = ``;
      showSavedPlan();
    });
  }

  // home picker
  const pickerBtn = document.querySelector(`#pickerBtn`);
  if (pickerBtn) {
    pickerBtn.addEventListener(`click`, () => {
      const weather = document.querySelector(`#pickerWeather`).value;
      const budget = document.querySelector(`#pickerBudget`).value;
      let suggestion = places.filter((place) => {
        if (weather === `hot` && place.indoorOutdoor !== `Indoor`) return false;
        if (weather === `nice` && place.indoorOutdoor !== `Outdoor`) return false;
        if (budget === `Free` && place.costType !== `Free`) return false;
        return true;
      });
      let pick = suggestion[0];
      if (!pick) {
        pick = places.find((p) => p.indoorOutdoor === `Indoor`) || places[0];
      }
      document.querySelector(`#pickerResult`).textContent = `Try this: ${pick.name} in ${pick.area} - ${pick.description}`;
    });
  }

  const welcome = document.querySelector(`#welcomeMessage`);
  const savedPlan = JSON.parse(localStorage.getItem(`riyadhWeekendPlan`));
  if (welcome && savedPlan) {
    welcome.textContent = `Welcome back, ${savedPlan.name}! Your last plan was for ${savedPlan.date}.`;
  }
}

document.addEventListener(`DOMContentLoaded`, setupPage);