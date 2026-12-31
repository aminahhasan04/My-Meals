const recipes = [
    {
        name: 'chicken tacos',
        image: 'images/chicken-tacos.svg',
        type: 'dinner',
        minutes: 40,
        ingredients: ['mini tortilla wraps', 'grated cheese', 'chicken breast', 'seasonings: garlic powder, onion powder, cajun, chilli powder, paprika, cumin, salt, pepper', 'pico de gallo: onion, jalapenos, coriander', 'PK foods peri peri sauce', 'lime'],
        method: [
            'season and cook the chicken.',
            'prepare the pico de gallo, adding lime and salt.',
            'prepare pan with oil and chilli or paprika powder, on low heat.',
            'place tortilla in pan, coating both sides in oil before putting a handful of cheese on one side.',
            'add chicken and fold tortilla over to form the taco shape. keep flipping both sides until golden brown.',
            'remove from pan and insert pico de gallo and peri peri sauce. add lime juice to taste.',
            'repeat steps 3-6 for the remaining tacos!'
        ]
    },
    {
        name: 'Shrimp tacos',
        image: 'images/shrimp-tacos.svg',
        type: 'dinner',
        minutes: 60,
        videos: [
            { style: 'Mexican style', creator: '@_munaskitchen', link: 'https://vm.tiktok.com/YGv1opPk5/' },
            { style: 'Mexican style', creator: '@vessys_gourmet_kitchen', link: 'https://vm.tiktok.com/YG7BskK8V/' },
            { style: 'UK Asian style', creator: '@lailaspantry', link: 'https://vm.tiktok.com/YG7BsBJ62/' }
        ],
        ingredients: ['mini tortilla wraps', 'shrimp', 'shrimp seasonings: salt, pepper, paprika, chilli powder, cumin, garlic powder, onion powder, lime juice', 'avocado crema: greek yoghurt/sour cream, avocado, garlic, coriander, lime juice, salt, cumin', 'mango salsa: mango, red onion, coriander, tomato, jalepenos/chillis, salt, lime juice'],
        method: [
            'season and cook the shrimp',
            'prepare the mango salsa',
            'prepare the avocado crema using a blender',
            'assemble into taco - either fry the tortilla or use it fresh',
        ]
    },
    {
        name: 'Hot honey salmon bites with rice',
        image: 'images/salmon-bites.svg',
        type: 'dinner',
        minutes: 20,
        ingredients: ['salmon', 'salmon seasoning: soy sauce, chilli flakes, lemon juice, pepper, siracha sauce, honey', '1 cup rice', 'spring onion (optional)'],
        method: [
            'wash 1 cup of rice till water is clear then cook in saucepan on high heat with 2-3 cups of water and leave till water has evaporated',
            'meanwhile, wash salmon, leave skin on. chop in to squares.',
            'coat in seasoning, add a splash of water, then place into pan on medium heat NO OIL',
            'flip salmon till all sides are cooked and pink - roughly 2-3 minutes. sauce should have thickened',
            'assemble salmon and rice on to plate + enjoy!'
        ]
    },
    {
        name: 'Gigi Hadid pasta',
        image: 'images/spicy-pasta.svg',
        type: 'dinner',
        minutes: 0,
        ingredients: [],
        method: []
    },
    {
        name: 'Lasagna sheet pasta',
        image: 'images/lasagna-pasta.svg',
        type: 'dinner',
        minutes: 0,
        ingredients: [],
        method: []
    },
    {
        name: 'Shawarma',
        image: 'images/shawarma.svg',
        type: 'dinner',
        minutes: '30-60',
        videos: [
            { style: 'Longer recipe', creator: '@thegoldenbalance', link: 'https://vm.tiktok.com/YG7B7ASWy/' },
            { style: 'Shorter recipe', creator: '@momanieats', link: 'https://vm.tiktok.com/YG7qjLKaa/' }
        ],
        versions: [
            {
                label: 'See long recipe',
                ingredients: [
                    'lebanese shawarma flatbread',
                    'chicken breast',
                    'chicken marinade: full fat yoghurt, olive oil, garlic cube, tomato/red pepper paste, lemon juice',
                    'chicken seasoning: salt, cumin, smoked paprika, garlic powder, onion powder, black pepper',
                    'homemade garlic sauce: lemon juice, garlic cloves and olive oil',
                    'red coat sauce: 1/4 cup oil, 1/4 cup water, 1/4 cup tomato paste, 2 tbsp ketchup, 2 tsp cayenne pepper, 1 tsp sumac, salt to taste',
                    'pickled gherkins',
                    'chips (optional)'
                ],
                method: [
                    'coat the chicken in the marinade and seasoning',
                    'cook on tray in the oven at 180C for about 20 minutes',
                    'blend olive oil, lemon juice and garlic cloves for the garlic sauce',
                    'mix the red coat sauce ingredients together',
                    'assemble shawarma, adding the chicken, garlic sauce, gherkins and chips',
                    'coat in the red sauce and place in a pan on low heat'
                ]
            },
            {
                label: 'See short recipe',
                ingredients: [
                    'lebanese shawarma flatbread',
                    'chicken breast',
                    'chicken seasoning: salt, cumin, smoked paprika, garlic powder, onion powder, black pepper',
                    'homemade garlic sauce: lemon juice, garlic cloves and olive oil',
                    'red coat sauce: olive oil, tomato paste, sumac',
                    'pickled gherkins',
                    'chips (optional)'
                ],
                method: [
                    'season the chicken and cook on the stove',
                    'blend olive oil, lemon juice and garlic cloves for the sauce',
                    'assemble shawarma, adding the chicken, garlic sauce, gherkins and chips',
                    'coat in red sauce and place wrap in to pan on low heat'
                ]
            }
        ]
    }
];
