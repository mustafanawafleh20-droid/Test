alert("أهلًا بك، دعنا نساعدك بوجبة اليوم");


const time = document.getElementById("timeSelect");
const recipes = document.getElementById("recipes");

const homePage = document.getElementById("homePage");
const recipePage = document.getElementById("recipePage");

const userName = document.getElementById("userName");
const nameError = document.getElementById("nameError");

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");

const recipeTitle = document.getElementById("recipeTitle");
const recipeTime = document.getElementById("recipeTime");
const ingredients = document.getElementById("ingredients");
const steps = document.getElementById("steps");


let selectedRecipe = "";
let selectedTime = "";


const recipeData = {

    "قلاية بندورة": {

        time: 10,

        ingredients: [
            "3 حبات بندورة",
            "2 فص ثوم",
            "ملعقة كبيرة زيت زيتون",
            "ملح وفلفل حسب الرغبة"
        ],

        steps: [
            "قطّع 3 حبات بندورة وفصي الثوم - دقيقتان.",
            "سخّن ملعقة زيت الزيتون ثم أضف الثوم وحرّكه - دقيقة واحدة.",
            "أضف البندورة إلى المقلاة واتركها على نار متوسطة - 5 دقائق.",
            "أضف الملح والفلفل واترك البندورة تتسبك - دقيقتان."
        ]

    },


    "قلاية بيض بتونة": {

        time: 10,

        ingredients: [
            "بيضتان",
            "علبة تونة",
            "حبة بندورة",
            "ملح وفلفل",
            "ملعقة زيت"
        ],

        steps: [
            "قطّع حبة البندورة - دقيقتان.",
            "سخّن ملعقة الزيت وأضف البندورة - دقيقتان.",
            "أضف علبة التونة وحرّكها مع البندورة - دقيقتان.",
            "أضف البيض والملح والفلفل وحرّك حتى ينضج البيض - 4 دقائق."
        ]

    },


    "شاورما بالبيت": {

        time: 30,

        ingredients: [
            "صدر دجاج مقطع",
            "ملعقة زيت",
            "عصير ليمون",
            "بهارات شاورما",
            "خبز عربي",
            "مخلل"
        ],

        steps: [
            "قطّع صدر الدجاج إلى شرائح وتبّله بعصير الليمون وبهارات الشاورما - 5 دقائق.",
            "سخّن ملعقة الزيت في المقلاة - 2 دقيقة.",
            "أضف الدجاج المتبل إلى المقلاة واطبخه مع التقليب - 15 دقيقة.",
            "ضع الدجاج داخل الخبز العربي وأضف المخلل والصلصة - 5 دقائق.",
            "رتب الشاورما وقدّمها - 3 دقائق."
        ]

    },


    "فاهيتا": {

        time: 30,

        ingredients: [
            "صدر دجاج مقطع",
            "فلفل أخضر",
            "بصل",
            "زيت",
            "بابريكا",
            "ملح وفلفل"
        ],

        steps: [
            "قطّع صدر الدجاج والفلفل الأخضر والبصل - 5 دقائق.",
            "تبّل الدجاج بالبابريكا والملح والفلفل - 3 دقائق.",
            "سخّن الزيت ثم أضف الدجاج واطبخه مع التقليب - 12 دقيقة.",
            "أضف الفلفل والبصل وحرّك المكونات حتى تنضج - 8 دقائق.",
            "قدّم الفاهيتا مع الخبز أو الأرز - دقيقتان."
        ]

    },


    "مقلوبة": {

        time: 90,

        ingredients: [
            "أرز",
            "دجاج",
            "باذنجان",
            "بصل",
            "بهارات وملح"
        ],

        steps: [
            "اغسل الأرز وانقعه بالماء وحضّر باقي المكونات - 10 دقائق.",
            "قطّع الباذنجان والبصل وحمّرهما في الزيت - 20 دقيقة.",
            "اطبخ الدجاج مع الماء والملح والبهارات حتى ينضج - 30 دقيقة.",
            "رتّب الدجاج والباذنجان والبصل ثم الأرز في القدر - 10 دقائق.",
            "أضف ماء طبخ الدجاج واترك الأرز ينضج على نار هادئة - 15 دقيقة.",
            "اترك المقلوبة ترتاح ثم اقلب القدر في طبق التقديم - 5 دقائق."
        ]

    },


    "منسف": {

        time: 90,

        ingredients: [
            "لحم",
            "أرز",
            "جميد",
            "لبن",
            "لوز أو صنوبر",
            "خبز شراك"
        ],

        steps: [
            "اغسل الأرز وحضّره للطبخ - 10 دقائق.",
            "اطبخ اللحم في الماء مع الملح والبهارات حتى ينضج - 40 دقيقة.",
            "حضّر الجميد واللبن واخلطهما معًا على نار هادئة - 15 دقيقة.",
            "أضف اللحم المطبوخ إلى صلصة الجميد واتركه معها - 10 دقائق.",
            "اطبخ الأرز وحمّص اللوز أو الصنوبر - 10 دقائق.",
            "ضع خبز الشراك ثم الأرز واللحم وصلصة الجميد والمكسرات - 5 دقائق."
        ]

    }

};


time.onchange = function () {

    recipes.innerHTML = "";

    selectedRecipe = "";

    selectedTime = time.value;

    let food = [];


    if (time.value == "10") {

        food = [
            "قلاية بندورة",
            "قلاية بيض بتونة"
        ];

    }

    else if (time.value == "30") {

        food = [
            "شاورما بالبيت",
            "فاهيتا"
        ];

    }

    else if (time.value == "90") {

        food = [
            "مقلوبة",
            "منسف"
        ];

    }


    food.forEach(function (recipe) {

        const button = document.createElement("button");

        button.innerHTML = recipe;

        button.className = "recipe-option";


        button.onclick = function () {

            selectedRecipe = recipe;

            recipes.querySelectorAll("button").forEach(function (btn) {

                btn.style.opacity = "0.6";

            });

            button.style.opacity = "1";

        };


        recipes.appendChild(button);

    });

};


startButton.onclick = function () {

    const name = userName.value.trim();


    if (name == "") {

        nameError.innerHTML =
            "يرجى كتابة اسمك أولًا";

        return;
    }


    if (selectedRecipe == "") {

        nameError.innerHTML =
            "يرجى اختيار الطبخة أولًا";

        return;
    }


    nameError.innerHTML = "";


    document.getElementById("welcome").innerHTML =
        "أهلًا " + name + "، هذه الوصفة المناسبة لك";


    recipeTitle.innerHTML = selectedRecipe;


    recipeTime.innerHTML =
        "الوقت الإجمالي: " +
        recipeData[selectedRecipe].time +
        " دقيقة";


    ingredients.innerHTML = "";
    steps.innerHTML = "";


    recipeData[selectedRecipe].ingredients.forEach(function (item) {

        const li = document.createElement("li");

        li.innerHTML = item;

        ingredients.appendChild(li);

    });


    recipeData[selectedRecipe].steps.forEach(function (item) {

        const li = document.createElement("li");

        li.innerHTML = item;

        steps.appendChild(li);

    });


    homePage.classList.add("hidden");

    recipePage.classList.remove("hidden");

};


backButton.onclick = function () {

    recipePage.classList.add("hidden");

    homePage.classList.remove("hidden");

    recipes.innerHTML = "";

    time.value = "";

    userName.value = "";

    selectedRecipe = "";

    selectedTime = "";

    nameError.innerHTML = "";

};
