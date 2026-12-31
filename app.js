const list = document.getElementById('recipe-list');
const search = document.getElementById('search');

// turns ingredients or steps into a list on the page
function makeList(items, listType) {
    const newList = document.createElement(listType);

    for (const item of items) {
        const line = document.createElement('li');
        line.textContent = item;
        newList.append(line);
    }

    return newList;
}

// makes a section that opens and closes, e.g. "See recipe"
function makeSection(label) {
    const section = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = label;
    section.append(summary);
    return section;
}

// makes a section with the ingredients and method inside
function makeRecipe(label, ingredients, method) {
    const section = makeSection(label);

    const ingredientsTitle = document.createElement('h3');
    ingredientsTitle.textContent = 'Ingredients';

    const methodTitle = document.createElement('h3');
    methodTitle.textContent = 'Method';

    section.append(
        ingredientsTitle,
        makeList(ingredients, 'ul'),
        methodTitle,
        makeList(method, 'ol')
    );
    return section;
}

function showRecipes(recipesToShow) {
    list.innerHTML = ''; // clear the page first

    for (const recipe of recipesToShow) {
        const card = document.createElement('div');
        card.classList.add('recipe-card');

        if (recipe.image) {
            const photo = document.createElement('img');
            photo.src = recipe.image;
            photo.alt = recipe.name;
            card.append(photo);
        }

        const title = document.createElement('h2');
        title.textContent = recipe.name;

        const info = document.createElement('p');
        info.textContent = `${recipe.type} - ${recipe.minutes} minutes`;

        card.append(title, info);

        if (recipe.versions) {
            // more than one way to make it, e.g. long and short
            for (const version of recipe.versions) {
                card.append(makeRecipe(version.label, version.ingredients, version.method));
            }
        } else if (recipe.ingredients.length > 0) {
            card.append(makeRecipe('See recipe', recipe.ingredients, recipe.method));
        }

        if (recipe.videos) {
            const videoSection = makeSection('See TikToks');

            for (const video of recipe.videos) {
                const link = document.createElement('a');
                link.href = video.link;
                link.textContent = `${video.style}\n${video.creator}`;
                link.target = '_blank'; // opens in a new tab
                videoSection.append(link);
            }

            card.append(videoSection);
        }

        list.append(card);
    }
}

// puts all the words we want to search into one piece of text
function searchText(recipe) {
    let text = recipe.name;

    if (recipe.versions) {
        for (const version of recipe.versions) {
            text += ' ' + version.ingredients.join(' ');
        }
    } else {
        text += ' ' + recipe.ingredients.join(' ');
    }

    return text.toLowerCase();
}

search.addEventListener('input', function() {
    const word = search.value.trim().toLowerCase();

    // keep only the recipes that contain the word
    const matches = recipes.filter(function(recipe) {
        return searchText(recipe).includes(word);
    });

    showRecipes(matches);

    if (matches.length === 0) {
        list.textContent = 'No recipes found. Try another word.';
    }
});

showRecipes(recipes);
