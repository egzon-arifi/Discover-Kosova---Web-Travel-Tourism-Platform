//DOM selector


//kejt harta (qato paths)
const mapRegions=$(".map-region")

//legend region
const legendRegion=$("#region-pill")

//dropdowni per regionselect
const regionSelect=$("#region-select")

//butonat per filtera
const filterButton=$(".filter-btn")

//search bari
const searchBar=$("#search")

//elementet n ekran qe dalin, summary t regjionit
const regioni=$("#region")
const sezona=$("#sezona")
const kategoria=$("#kategoria")
const rekomandim=$("#rekomandim")
const hyrja=$("#hyrja")

//sectioni i location cards qe dalin
const locationCards=$("#location-cards")

//tabela ku dalin permbledhja 
const tableData=$("#table-data")

//states
let activeRegion="all" 
let activeCategory="all"
let Search=""


//FUNKSIONET E FAQES

//e bon update region summary
function summaryUpdate(){
    currentInfo=regionInfo.find((info)=>info.id===activeRegion)
    legendRegion.text(currentInfo.region);
    regioni.text("Region: " + currentInfo.region);
    sezona.text("Best Season: " + currentInfo.sezona);
    kategoria.text("Category: " + currentInfo.kategoria);
    rekomandim.text("Recommended Duration: " + currentInfo.rekomandim);
    hyrja.text("Entry Fee: " + currentInfo.hyrja);
}

//e bon njejt harten me at drop down te selectorve 
function mapUpdate() {
    regionSelect.val(activeRegion);
    mapRegions.removeClass("active");

    if (activeRegion !== "all") {
        mapRegions.filter(`[data-region="${activeRegion}"]`).addClass("active");
    }
}

//FILTRIMI (map filter join)
function renderDestinations() {
    // filtrimi, kqyr cili region selected/ nese o all, edhe te searchi behen lowercase se includes trajton ndryshe karakterat 
    const filtered = destinations.filter((item) => {
        const matchesRegion = activeRegion === "all" || item.region === activeRegion;
        const matchesCategory = activeCategory === "all" || item.category === activeCategory;

        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
            query === "" ||
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.region.toLowerCase().includes(query);

        return matchesRegion && matchesCategory && matchesSearch;
    });

    // 2. nese useri shkrun diqka qe nuk ekziston
    if (filtered.length === 0) {
        locationCards.html('<p class="no-results">No destinations found matching your filters.</p>');
        tableData.empty();
        return;
    }

    // 3. vendosja neper cards 
    const cardsHTML = filtered
        .map((item) => {
            return (
                '<article class="location-card">' +
                '<img src="' + item.image + '" alt="' + item.alt + '">' +
                '<div class="card-content">' +
                '<h3>' + item.name + '</h3>' +
                '<p class="card-meta">' + item.region + ' &bull; ' + item.category + '</p>' +
                '<p>' + item.description + '</p>' +
                '</div>' +
                '</article>'
            );
        })
        .join("");

    locationCards.html(cardsHTML);

    // 4. tabela e quick factsve
    const tableHTML = filtered
        .map((item) => {
            return (
                '<tr>' +
                '<td>' + item.name + '</td>' +
                '<td>' + item.region + '</td>' +
                '<td>' + item.category + '</td>' +
                '<td>' + item.bestSeason + '</td>' +
                '<td>' + item.duration + '</td>' +
                '<td>' + item.entryFee + '</td>' +
                '</tr>'
            );
        })
        .join("");

    tableData.html(tableHTML);
}
// LISTENERS
// 1. harta
mapRegions.on("click", function () {
    activeRegion = $(this).attr("data-region");
    mapUpdate();
    summaryUpdate();
    renderDestinations();
});

// 2. dropdowni regioneve
regionSelect.on("change", function () {
    activeRegion = regionSelect.val();
    mapUpdate();
    summaryUpdate();
    renderDestinations();
});

// 3. category buttons
filterButton.on("click", function () {
    activeCategory = $(this).attr("id");
    filterButton.removeClass("active");
    $(this).addClass("active");
    renderDestinations();
});

// 4. search bari
searchBar.on("input", function () {
    searchQuery = searchBar.val().trim().toLowerCase();
    renderDestinations();
});

//info e rejgionieve

const regionInfo=[
   {
        id:"all",   
        region:"Kosovo (All regions)",
        sezona:"Year-round",
        kategoria:"All categories",
        rekomandim:"3-5 Days",
        hyrja:"Mostly Free"
    },
    {
        id: "prishtina",
        region: "Prishtina",
        sezona: "Year-round",
        kategoria: "Urban & Cultural",
        rekomandim: "1-2 Days",
        hyrja: "Free"
    },
    {
        id: "prizren",
        region: "Prizren",
        sezona: "Spring-Autumn",
        kategoria: "Historical & Nature",
        rekomandim: "2 Days",
        hyrja: "Free"
    },
    {
        id: "peja",
        region: "Peja",
        sezona: "Spring-Autumn",
        kategoria: "Nature & Cultural",
        rekomandim: "2 Days",
        hyrja: "Free"
    },
    {
        id: "gjakova",
        region: "Gjakova",
        sezona: "Spring-Autumn",
        kategoria: "Historical & Cultural",
        rekomandim: "1 Day",
        hyrja: "Free"
    },
    {
        id: "mitrovica",
        region: "Mitrovica",
        sezona: "Spring-Autumn",
        kategoria: "Urban & Nature",
        rekomandim: "1 Day",
        hyrja: "Free / Varies"
    },
    {
        id: "ferizaj",
        region: "Ferizaj",
        sezona: "Winter & Summer",
        kategoria: "Nature & Cultural",
        rekomandim: "1-2 Days",
        hyrja: "Free / Ski Pass"
    },
    {
        id: "gjilan",
        region: "Gjilan",
        sezona: "Spring-Autumn",
        kategoria: "Historical & Nature",
        rekomandim: "1 Day",
        hyrja: "Free"
    }
]

// infot e vendeve qe kan mu duk, si array i objekteve, 21 total 3 per qdo regjion
const destinations= [
    {//Prishtina
        id: "prishtina-center",
        name: "Prishtina City Center (Newborn & Mother Teresa Blvd)",
        region: "prishtina",
        category: "urban",
        bestSeason: "Year-round",
        duration: "2-3 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pr1.jpg",
        alt: "Newborn monument and Mother Teresa Boulevard in Prishtina",
        description: "The lively heart of the capital, featuring the iconic Newborn monument, cafes, and pedestrian boulevard."
    },
    {
        id: "national-library",
        name: "National Library of Kosovo",
        region: "prishtina",
        category: "cultural",
        bestSeason: "Year-round",
        duration: "1 hr",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pr2.jpg",
        alt: "Exterior of the National Library of Kosovo with domes and metal lattice",
        description: "Famous for its bold modernist architecture with 99 white domes and a signature metal lattice facade."
    },
    {
        id: "germia-park",
        name: "Germia Park",
        region: "prishtina",
        category: "nature",
        bestSeason: "Spring-Summer",
        duration: "Half Day",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pr3.jpg",
        alt: "Forest trails and green hills inside Germia Park",
        description: "A spacious wooded park on the edge of the city with hiking trails, picnic spots, and a public pool in summer."
    },
    // Prizren
    {
        id: "prizren-old-town",
        name: "Prizren Old Town (Shadervan & Stone Bridge)",
        region: "prizren",
        category: "historical",
        bestSeason: "Spring-Autumn",
        duration: "2-3 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pz1.webp",
        alt: "Stone Bridge and cobbled streets of Prizren Old Town",
        description: "Ottoman-era cobbled streets lined with traditional shops, mosques, riverside cafes, and the historic Stone Bridge."
    },
    {
        id: "prizren-fortress",
        name: "Prizren Fortress (Kalaja)",
        region: "prizren",
        category: "historical",
        bestSeason: "Spring-Autumn",
        duration: "1-2 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pz2.jpg",
        alt: "Panoramic view of Prizren from the fortress walls",
        description: "A hilltop medieval fortress offering sweeping views over Prizren, especially popular at sunset."
    },
    {
        id: "sharr-mountains",
        name: "Sharr Mountains (Prevalla & National Park)",
        region: "prizren",
        category: "nature",
        bestSeason: "Summer & Winter",
        duration: "Full Day",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pz3.jpg",
        alt: "Alpine peaks and meadows in the Sharr Mountains",
        description: "A rugged mountain range known for alpine hiking, glacial lakes, wildlife, and fresh mountain air."
    },
    // Peja
    {
        id: "cursed-mountains",
        name: "Accursed Mountains (Bjeshkët e Nemuna)",
        region: "peja",
        category: "nature",
        bestSeason: "Summer-Autumn",
        duration: "Full Day",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pe1.jpg",
        alt: "Dramatic peaks of Bjeshkët e Nemuna in western Kosovo",
        description: "Towering limestone peaks and remote valleys ideal for multi-day treks and scenic mountain photography."
    },
    {
        id: "rugova-canyon",
        name: "Rugova Canyon",
        region: "peja",
        category: "nature",
        bestSeason: "Spring-Autumn",
        duration: "Half Day",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/pe2.jpg",
        alt: "Steep cliffs and river winding through Rugova Canyon",
        description: "A dramatic mountain gorge stretching west from Peja, popular for hiking, ziplining, and via ferrata routes."
    },
    {
        id: "patriarchate-peja",
        name: "Patriarchate of Peja",
        region: "peja",
        category: "cultural",
        bestSeason: "Year-round",
        duration: "1 hr",
        entryFee: "Free (ID required)",
        image: "assets/images/destinations-imgs/pe3.jpg",
        alt: "Medieval frescoed churches of the Patriarchate of Peja",
        description: "A UNESCO-listed medieval monastery complex set at the entrance to Rugova Canyon, noted for its frescoes."
    },
    // Gjakova
    {
        id: "gjakova-pazar",
        name: "Gjakova Old Bazaar (Çarshia e Madhe)",
        region: "gjakova",
        category: "historical",
        bestSeason: "Spring-Autumn",
        duration: "2 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/gjk1.jpg",
        alt: "Traditional wooden shops along Gjakova Old Bazaar",
        description: "One of the oldest bazaars in the Balkans, known for craft workshops, traditional cafes, and Ottoman architecture."
    },
    {
        id: "hadum-mosque",
        name: "Hadum Mosque",
        region: "gjakova",
        category: "cultural",
        bestSeason: "Year-round",
        duration: "45 min",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/gjk2.jpg",
        alt: "Stone dome and minaret of Hadum Mosque in Gjakova",
        description: "A 16th-century mosque in the heart of the Old Bazaar admired for its painted floral interior and stonework."
    },
    {
        id: "shkugez-park",
        name: "Shkugëz Park",
        region: "gjakova",
        category: "nature",
        bestSeason: "Spring-Summer",
        duration: "1-2 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/gjk3.JPG",
        alt: "Quiet pine forest and walking paths in Shkugëz Park",
        description: "A peaceful forested hill just outside Gjakova favored by locals for walks, views, and relaxing afternoons."
    },
    // Mitrovica
    {
        id: "iber-bridge",
        name: "Ibar Bridge & Mitrovica City Center",
        region: "mitrovica",
        category: "urban",
        bestSeason: "Year-round",
        duration: "1-2 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/mi1.jpg",
        alt: "Pedestrian bridge spanning the Ibar River in Mitrovica",
        description: "The central landmark spanning the Ibar River"
    },
    {
        id: "trepca-museum",
        name: "Trepça Crystal Museum (Stan Terg)",
        region: "mitrovica",
        category: "cultural",
        bestSeason: "Year-round",
        duration: "1 hr",
        entryFee: "Check on site",
        image: "assets/images/destinations-imgs/mi2.webp",
        alt: "Display of mineral crystals inside the Trepça Museum",
        description: "A unique geology museum showcasing rare, shimmering crystals extracted from the historic Trepça mines."
    },
    {
        id: "shala-bajgores",
        name: "Shala e Bajgorës",
        region: "mitrovica",
        category: "nature",
        bestSeason: "Spring-Autumn",
        duration: "Half Day",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/mi3.jpg",
        alt: "Rolling green ridges and villages of Shala e Bajgorës",
        description: "A scenic highland area northeast of Mitrovica known for open pastures, mountain roads, and traditional villages."
    },
    // Ferizaj
    {
        id: "brezovica",
        name: "Brezovica Ski Resort",
        region: "ferizaj",
        category: "nature",
        bestSeason: "Winter & Summer",
        duration: "Full Day",
        entryFee: "Paid (Ski pass)",
        image: "assets/images/destinations-imgs/fer1.jpeg",
        alt: "Snowy slopes and mountains at Brezovica Ski Resort",
        description: "Kosovo's premier alpine ski resort in winter and a cool hiking escape in the warmer months."
    },
    {
        id: "nerodime-river",
        name: "Nerodime River Bifurcation",
        region: "ferizaj",
        category: "nature",
        bestSeason: "Spring-Summer",
        duration: "1 hr",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/fer2.jpg",
        alt: "Fork of the Nerodime River splitting into two branches",
        description: "A rare natural phenomenon where one river splits into two branches flowing toward two different seas."
    },
    {
        id: "shared-courtyard",
        name: "Shared Courtyard Mosque & Orthodox Church",
        region: "ferizaj",
        category: "cultural",
        bestSeason: "Year-round",
        duration: "45 min",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/fer3.jpg",
        alt: "Mosque and Orthodox church standing side by side in Ferizaj",
        description: "A notable symbol of coexistence where the town's mosque and church stand directly beside each other."
    },
    // Gjilan
    {
        id: "pogragja-fortress",
        name: "Pogragja Fortress",
        region: "gjilan",
        category: "historical",
        bestSeason: "Spring-Autumn",
        duration: "1-2 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/gjl1.jpg",
        alt: "Stone ruins of Pogragja Fortress overlooking the river valley",
        description: "Ancient hilltop fortress ruins offering quiet trails and wide views across the Morava e Binçës valley."
    },
    {
        id: "karadark-mountains",
        name: "Karadak Mountains",
        region: "gjilan",
        category: "nature",
        bestSeason: "Spring-Autumn",
        duration: "Half Day",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/gjl2.jpg",
        alt: "Forested hills and trails of the Karadak Mountains",
        description: "Rolling forested peaks along the southeastern border, great for day hikes and outdoor picnics."
    },
    {
        id: "gjilan-center",
        name: "Gjilan City Center & Park",
        region: "gjilan",
        category: "urban",
        bestSeason: "Year-round",
        duration: "1-2 hrs",
        entryFee: "Free",
        image: "assets/images/destinations-imgs/gjl3.jpeg",
        alt: "Tree-lined promenade and park in central Gjilan",
        description: "A welcoming eastern city hub with a central park, lively cafes, and easy access to nearby hills."
    }
]