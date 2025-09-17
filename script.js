

async function fetchData(keyWord = 'Spider-man', minYear = 2000, maxYear = 2026, minRating = 20, maxRating = 100) {
    const url = `https://streaming-availability.p.rapidapi.com/shows/search/filters?country=US&year_max=${maxYear}&series_granularity=show&order_direction=asc&order_by=original_title&year_min=${minYear}&keyword=${keyWord}&genres_relation=or&output_language=en&rating_max=${maxRating}&rating_min=${minRating}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '',
            'x-rapidapi-host': 'streaming-availability.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        return result
    } catch (error) {
        console.error(error);
    }


}

function displayData(data) {
    const container = document.getElementById('TVshows')

    data.shows.map(item => {
        if (item.originalTitle[0] == "#") item.originalTitle = item.originalTitle.slice(1)
        return (`<li class="item">
                    <img class="poster" src=${item.imageSet.verticalPoster.w240} alt="">
                    <div class="filmInfo">

                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                                <div class="top--first__section">
                                <h3 class="title">${item.originalTitle}</h3>
                                <div style="font-size: x-small; background-color: white; color: black; display: flex; align-items: center; padding-inline: 2px; border-radius: 8px; height: 18px; font-weight: bolder;">${item.showType}</div>
                                </div>

                                <div class="item--score" style="background-color: ${getGreenToRed(item.rating)};">
                                    <span style="color: black"><i class="fa fa-metacritics"></i>Metacritics: </span>
                                    <span style="color: black" id="metacritics">${item.rating ? item.rating : 'N/A'}</span>
                                </div>
                            </div>

                            <div class="releaseYear">${item.releaseYear ? item.releaseYear : ''}</div>


                            <div class="actorsBox">
                                <div style="font-weight: bolder; margin-top: 4px;">🎭Actors:</div>
                                <ul class="actors">
                                    ${item.cast.map(actor => `<li>${actor}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="bottom--first__section">

                                <div style="display: flex; align-items: center; flex-direction: column;">
                                    <div style="font-weight: bolder;">🛰️Genres:</div>
                                    <ul class="genres">
                                    ${item.genres.map(genres => `<li>${genres.name}</li>`).join('')}
                                    </ul>
                                </div>

                                <div class="time--info">
                                    <div>
                                        ⏱️Runtime:
                                    </div> 
                                    <span id="runTime">${item.runtime} minutes</span>
                                </div>

                                <div class="availableOn">
                                    <div>📺Available on:</div>
                                    <ul id="AvailableOn">${item.streamingOptions.us.map((option, prev) => 
                                        (prev - 1) >= 0 && option.service.name == item.streamingOptions.us[prev - 1].service.name ? null : `<li>${option.service.name}</li>`).join('')
                                        }</ul>
                                </div>
                            </div>

                        </div>
                        <div id="second--partition">
                            <div style="font-weight: bolder;">📃Overview:</div>
                            <p id="description">${item.overview}</p>
                        </div>

                    </div>
                </li>
        `)
    }).forEach(li => container.innerHTML += li)
}

function getGreenToRed(percent){
    const r = percent < 50 ? 255 : Math.floor(255 - (percent * 2 - 100) * 255 / 100);
    const g = percent > 50 ? 255 : Math.floor((percent * 2) * 255 / 100);
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}00`;
}

function getInput() {

    const inputs = {}

    searchInput = document.getElementById('searchInput').value
    const minYear = document.getElementById('min--yearInput').value
    const maxYear = document.getElementById('max--yearInput').value
    const minRating = document.getElementById('min--ratingInput').value
    const maxRating = document.getElementById('max--ratingInput').value

    if (searchInput) {
        inputs.searchInput = searchInput;
    }
    if (minYear) {
        inputs.minYear = minYear;
    }
    if (maxYear) {
        inputs.maxYear = maxYear;
    }
    if (minRating) {
        inputs.minRating = minRating;
    }
    if (maxRating) {
        inputs.maxRating = maxRating;
    }

    return inputs
}

function clearData() {
    const container = document.getElementById('TVshows')
    container.innerHTML = ''
}

async function main() {
    clearData()
    const input = getInput()
    let fetchedData = await fetchData(input.searchInput, input.minYear, input.maxYear, input.minRating, input.maxRating)
    // console.log(fetchedData)
    displayData(fetchedData)
}

document.getElementById('searchBtn').addEventListener('click', main)

main()