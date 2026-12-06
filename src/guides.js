/* Ramakkalmedu travel guides. Each entry becomes its own pre-rendered page at
   /<slug>/ (see scripts/make-guides.mjs). These URLs were live before the
   2026-11 redesign and are still in Google's index, so keep the slugs. */

const DIST = "Roughly 75 km from Thekkady, 100 km from Munnar, 130 km from Kottayam and 150 km from Kochi.";
const PHONE = "+91 90746 85552";

export const guides = {
  "travel-guide": {
    nav: "Travel Guide",
    title: "Ramakkalmedu Travel Guide: Places to Visit & Stays | RKM Travel Hub",
    description:
      "Plan a Ramakkalmedu visit: Ramakkal rock, Kuravan–Kurathi statue, Amappara (Tortoise Rock), windmills, stays and group facilities at RKM Travel Hub, Idukki. Call / WhatsApp +91 90746 85552.",
    hero: "ramakalmedu_rock_view",
    heroAlt: "The Ramakkal rock viewpoint, Ramakkalmedu",
    crumb: "Travel guide",
    tag: "Ramakkalmedu · Idukki · Kerala",
    h1: ["Ramakkalmedu", "travel guide"],
    intro:
      "Ramakkalmedu (also written Ramakalmedu) is a windy highland on the Kerala–Tamil Nadu border in Idukki. Here is what to see, how to plan your day and where to freshen up, eat and stay.",
    sectionTag: "At a glance",
    sectionTitle: "What Ramakkalmedu is known for",
    sectionText: "Most visitors combine the viewpoint with two or three of these. Read the detailed guides below for each.",
    steps: [
      { label: "01", title: "Ramakkal rock & viewpoint", text: "The signature rock above the patchwork farms of Tamil Nadu, at the edge of the Western Ghats.", img: "ramakalmedu_rock_tamilnadu_view" },
      { label: "02", title: "Kuravan & Kurathi statue", text: "The well-known twin statue overlooking the valley — a natural stop with the viewpoint.", img: "ramakalmedu_kuravan_kurathi_statue" },
      { label: "03", title: "Amappara · Tortoise Rock", text: "A giant tortoise-shaped boulder on the ridge, usually reached by off-road jeep.", img: "ramakalmedu_tortoise", link: ["/jeep-safari/", "Jeep safari"] },
      { label: "04", title: "Windmill ridges", text: "Wind turbines on breezy grasslands — Ramakkalmedu is one of the windiest places in Kerala.", img: "ramakalmedu_windmills_elevated_view" },
      { label: "05", title: "FreshUp, food & stay at RKM Travel Hub", text: "FreshUp rooms, café, spices shop, dormitory, tent stay and homestay for families and groups.", img: "rkm_travel_hub_board", link: ["/ramakkalmedu-stay-camping/", "Stay options"] },
    ],
    tips: [
      ["Clock", "How long to stay", "A full day covers the main sights. Stay overnight to see both sunset and sunrise."],
      ["Sunrise", "Best time", "September to March is the most pleasant. Mornings and evenings have the best light; afternoons are very windy."],
      ["Car", "Getting here", `Ramakkalmedu is in Idukki district. ${DIST}`],
      ["Users", "Groups welcome", "Tourist buses, school, college and corporate groups can plan FreshUp, food, jeeps and stay with us."],
    ],
    faqs: [
      ["Where is Ramakkalmedu?", "Ramakkalmedu is a hill station in Idukki district, Kerala, on the border with Tamil Nadu, in the Western Ghats."],
      ["What are the main tourist places in Ramakkalmedu?", "The Ramakkal rock viewpoint, the Kuravan and Kurathi statue, Amappara (Tortoise Rock) and the windmill ridges."],
      ["Where can I stay in Ramakkalmedu?", `RKM Travel Hub offers dormitory, tent stay and homestay options. Call or WhatsApp ${PHONE} with your date and group size.`],
      ["How far is Ramakkalmedu?", DIST],
    ],
    wa: "Hi RKM Travel Hub! I'm planning a visit to Ramakkalmedu.\n\nDate:\nNumber of people:\nQuestions:",
  },

  "ramakkalmedu-tourist-places": {
    nav: "Tourist Places",
    title: "Ramakkalmedu Tourist Places & Things to Do | Idukki Guide – RKM Travel Hub",
    description:
      "Things to do in Ramakkalmedu, Idukki: Ramakkal rock viewpoint, Kuravan–Kurathi statue, Amappara (Tortoise Rock), windmills and more. Local tips from RKM Travel Hub – +91 90746 85552.",
    hero: "ramakalmedu_rock_elevated_rear_view",
    heroAlt: "Ramakkal rock seen from above",
    crumb: "Tourist places",
    tag: "Viewpoints · Landmarks · Windmills",
    h1: ["Ramakkalmedu", "tourist places"],
    intro:
      "The best places to see in and around Ramakkalmedu, from the famous rock and statue to Amappara and the windmill ridges — with tips from the RKM Travel Hub team.",
    sectionTag: "Places to see",
    sectionTitle: "Things to do in Ramakkalmedu",
    sectionText: "Access, weather and charges can change, so ask us or check locally before you set out.",
    steps: [
      { label: "01", title: "Ramakkal rock viewpoint", text: "Stand above the Tamil Nadu plains thousands of feet below. Give yourself time here and hold on to caps and phones — it gets very windy.", img: "ramakalmedu_rock_tamilnadu_view" },
      { label: "02", title: "Kuravan & Kurathi statue", text: "The landmark twin statue linked to the legend of the region, looking out over the valley.", img: "ramakalmedu_kuravan_kurathi_statue" },
      { label: "03", title: "Malamuzhakki Vezhambal sculpture", text: "A giant hornbill sculpture against the sky — a favourite photo stop.", img: "ramakalmedu_malamuzhakki_vezhambal" },
      { label: "04", title: "Amappara · Tortoise Rock", text: "A tortoise-shaped boulder on a high ridge, usually reached by off-road jeep along red-earth trails.", img: "ramakalmedu_tortoise", link: ["/jeep-safari/", "Book a jeep safari"] },
      { label: "05", title: "Windmill ridges", text: "Rows of wind turbines on the open grasslands, especially beautiful at sunset.", img: "ramakalmedu_windmills" },
      { label: "06", title: "Cumbum-side vineyards", text: "Add a vineyard visit on the Tamil Nadu side if you have a longer day.", img: "RamaKalMedu_Near_Vineyard" },
    ],
    tips: [
      ["Sunrise", "Go early or late", "Morning mist and evening light are the best times for views and photos."],
      ["Shirt", "Dress for wind", "Carry a light jacket and wear good shoes for the rocky paths."],
      ["Car", "Jeeps for Amappara", "The Tortoise Rock route is off-road; book a local jeep rather than taking your own car."],
      ["Clock", "Plan your day", "Use our one-day itinerary to fit the main places into a single relaxed day."],
    ],
    faqs: [
      ["What is famous in Ramakkalmedu?", "The Ramakkal rock viewpoint over Tamil Nadu, the Kuravan and Kurathi statue, Amappara (Tortoise Rock) and its strong winds and windmills."],
      ["How do I get to Amappara (Tortoise Rock)?", `It is usually reached by off-road jeep. RKM Travel Hub can arrange a jeep safari — call or WhatsApp ${PHONE}.`],
      ["Can I see all Ramakkalmedu tourist places in one day?", "Yes, the main places fit into one full day. See our one-day itinerary for a suggested plan."],
      ["How far is Ramakkalmedu?", DIST],
    ],
    wa: "Hi RKM Travel Hub! I'd like help planning my Ramakkalmedu sightseeing.\n\nDate:\nNumber of people:",
  },

  "ramakkalmedu-group-trips": {
    nav: "Group Trips",
    title: "Ramakkalmedu Group Trips & School Tour Facilities | RKM Travel Hub",
    description:
      "Planning a school tour, college trip or group visit to Ramakkalmedu? RKM Travel Hub has FreshUp rooms, toilets, café, dormitory, jeep safari and bus parking support. Call +91 90746 85552.",
    hero: "rkm_travel_hub_board",
    heroAlt: "RKM Travel Hub – FreshUp & Dormitory, Ramakkalmedu",
    crumb: "Group trips",
    tag: "School tours · College trips · Families · Corporate",
    h1: ["Group trips to", "Ramakkalmedu"],
    intro:
      "RKM Travel Hub is a practical stop for tourist buses and groups: FreshUp and toilets, food, jeeps for sightseeing and dormitory stay — all in one place.",
    sectionTag: "How it works",
    sectionTitle: "Planning a group visit",
    sectionText: "Tell us your plan in advance and we'll have things ready when your bus arrives.",
    steps: [
      { label: "01", title: "Share your group details", text: "Send your date, group size, age group, vehicle type and expected arrival time on WhatsApp.", img: "ramakalmedu_tamilnadu_view" },
      { label: "02", title: "FreshUp & toilets on arrival", text: "Clean bathrooms and toilets for the whole group, with space for buses and vans.", img: "rkm_travel_hub_board" },
      { label: "03", title: "Food & refreshments", text: "Breakfast, snacks and meals at RKM Café — let us know numbers in advance for large groups.", img: "RamaKalMedu_view" },
      { label: "04", title: "Jeeps for the whole group", text: "We can arrange several jeeps for Amappara and the viewpoints.", img: "ramakalmedu_jeeps_signboard", link: ["/jeep-safari/", "Jeep safari"] },
      { label: "05", title: "Dormitory stay & campfire", text: "Stay overnight in the dormitory and end the day around a campfire.", img: "20260927_065616", link: ["/ramakkalmedu-stay-camping/", "Stay options"] },
    ],
    tips: [
      ["Users", "Keep the group together", "Set a meeting point and assign adult supervisors for school groups at the viewpoints."],
      ["Shirt", "Windy and cool", "Ask everyone to carry a light jacket, water and good walking shoes."],
      ["Clock", "Book ahead", "For large groups, contact us a few days before so we can confirm capacity, food and jeeps."],
      ["BedDouble", "Make it overnight", "A night at Ramakkalmedu lets the group see both sunset and sunrise."],
    ],
    faqs: [
      ["Is RKM Travel Hub suitable for school and college tours?", "Yes. We are set up for tourist buses and groups with FreshUp rooms, toilets, food, dormitory stay and jeep safari support."],
      ["Is there parking for tourist buses?", "Yes, RKM Travel Hub offers bus and van parking support. Share your vehicle details when you enquire."],
      ["How do I book for a group?", `Call or WhatsApp ${PHONE} with your date, group size and what you need (FreshUp, food, jeeps, stay).`],
      ["How far is Ramakkalmedu?", DIST],
    ],
    wa: "Hi RKM Travel Hub! We are planning a group trip to Ramakkalmedu.\n\nDate:\nGroup size:\nVehicle (bus / van):\nNeed (FreshUp / food / jeeps / stay):",
  },

  "ramakkalmedu-stay-camping": {
    nav: "Stay & Camping",
    title: "Ramakkalmedu Stay, Dormitory & Tent Stay | RKM Travel Hub, Idukki",
    description:
      "Stay in Ramakkalmedu, Idukki: dormitory for groups, tent stay with campfire and homestay at RKM Travel Hub. Call / WhatsApp +91 90746 85552 for availability and rates.",
    hero: "20260927_065544",
    heroAlt: "Evening sky over the hills at Ramakkalmedu",
    crumb: "Stay & camping",
    tag: "Dormitory · Tent stay · Homestay · Campfire",
    h1: ["Stay & camping in", "Ramakkalmedu"],
    intro:
      "Sleep over in the hills: dormitory beds for groups, tent stay with a campfire, or a relaxed homestay — booked directly with RKM Travel Hub.",
    sectionTag: "Stay options",
    sectionTitle: "Choose your stay",
    sectionText: "Availability and rates change with the season, so message us with your dates and group size.",
    steps: [
      { label: "01", title: "Dormitory", text: "Practical, group-friendly beds for school tours, college trips and large families, with FreshUp facilities.", img: "rkm_travel_hub_board" },
      { label: "02", title: "Tent stay", text: "A closer-to-nature night in the cool mountain air.", img: "20260927_065544" },
      { label: "03", title: "Campfire night", text: "Warm food, stories and a campfire under the evening sky.", img: "20260927_065616" },
      { label: "04", title: "Homestay", text: "A relaxed, local-style stay for travellers who want a longer visit.", img: "RamaKalMedu_view" },
      { label: "05", title: "Wake up for sunrise", text: "Staying the night means you can catch the sunrise over the Western Ghats.", img: "20260927_070308", link: ["/ramakkalmedu-one-day-itinerary/", "One-day plan"] },
    ],
    tips: [
      ["Clock", "What to ask", "Tell us your dates, number of guests and stay type; we'll confirm availability, rate and what's included."],
      ["Shirt", "Nights are cool", "Carry warm clothes for the evening and early morning, especially in tents."],
      ["Users", "Groups", "Large groups can combine dormitory, food and jeep safari in one booking."],
      ["Car", "Parking", "Parking support is available for cars, vans and tourist buses."],
    ],
    faqs: [
      ["What stay options are there at Ramakkalmedu?", "RKM Travel Hub offers dormitory stay for groups, tent stay with campfire and homestay."],
      ["How much does a stay cost?", `Rates depend on the stay type, season and group size. Call or WhatsApp ${PHONE} for the current rate.`],
      ["Is camping allowed at the viewpoints?", "Please do not assume open camping is allowed at viewpoints or windmill sites. Book a tent stay with us instead."],
      ["How far is Ramakkalmedu?", DIST],
    ],
    wa: "Hi RKM Travel Hub! I'd like to enquire about a stay at Ramakkalmedu.\n\nDates:\nNumber of guests:\nStay type (dormitory / tent / homestay):",
  },

  "ramakkalmedu-one-day-itinerary": {
    nav: "One-day Plan",
    title: "Ramakkalmedu One-Day Itinerary | Things to Do in a Day – RKM Travel Hub",
    description:
      "Plan a day at Ramakkalmedu, Idukki: sunrise, Ramakkal rock viewpoint, Kuravan–Kurathi statue, windmills, Amappara jeep safari and sunset. FreshUp, food and stay at RKM Travel Hub – +91 90746 85552.",
    hero: "ramakalmedu_rock_tamilnadu_view",
    heroAlt: "The Ramakkal rock above the fields of Tamil Nadu",
    crumb: "One-day itinerary",
    tag: "Sunrise · Viewpoints · Windmills · Jeep safari",
    h1: ["Ramakkalmedu", "in one day"],
    intro:
      "A simple sunrise-to-campfire plan for Ramakkalmedu, Idukki: the Ramakkal rock, Kuravan–Kurathi statue, windmill ridges and an off-road jeep safari to Amappara, with FreshUp and food at RKM Travel Hub.",
    sectionTag: "The plan",
    sectionTitle: "Sunrise to campfire",
    sectionText: "Times are a guide. Move things around to suit your group, the weather and how early you arrive.",
    steps: [
      { label: "6:00 am", title: "Sunrise over the Western Ghats", text: "Start early for mist rolling over the hills and the first light on the Tamil Nadu plains below.", img: "20260927_070308" },
      { label: "8:00 am", title: "FreshUp & breakfast at RKM Travel Hub", text: "Clean bathrooms and toilets for the whole group, a café for breakfast and tea, and space for buses and vans.", img: "rkm_travel_hub_board" },
      { label: "9:30 am", title: "Ramakkal rock & Kuravan–Kurathi statue", text: "Walk up to the Ramakkal viewpoint on the Kerala–Tamil Nadu border and see the Kuravan and Kurathi statue overlooking the valley.", img: "ramakalmedu_rock_tamilnadu_view", link: ["/ramakkalmedu-tourist-places/", "Tourist places"] },
      { label: "11:30 am", title: "Windmill ridges", text: "The breezy grasslands and wind turbines that make Ramakkalmedu one of the windiest places in Kerala.", img: "ramakalmedu_windmills_elevated_view" },
      { label: "1:00 pm", title: "Lunch & rest", text: "Come back to the hub to eat, refresh and pick up spices, home-made chocolates and gifts from Galaxy Purchase Hub.", img: "RamaKalMedu_view" },
      { label: "3:00 pm", title: "Off-road jeep safari to Amappara", text: "Ride the red-earth trails to Amappara (Tortoise Rock) and hilltop viewpoints with a local jeep.", img: "ramakalmedu_jeeps_signboard", link: ["/jeep-safari/", "Jeep safari details"] },
      { label: "5:30 pm", title: "Sunset at the viewpoints", text: "Golden light over the windmills and the patchwork fields of Tamil Nadu.", img: "ramakalmedu_windmills" },
      { label: "7:00 pm", title: "Campfire & overnight stay", text: "Stay on with a campfire, then sleep over in the dormitory, a tent or a homestay.", img: "20260927_065616", link: ["/ramakkalmedu-stay-camping/", "Stay options"] },
    ],
    tips: [
      ["Clock", "How much time?", "A relaxed visit takes a full day. If you are short of time, the viewpoints and windmills fit into half a day."],
      ["Sunrise", "Best time to visit", "September to March is the most pleasant. Early morning and late evening give the best light; afternoons can be very windy."],
      ["Shirt", "What to carry", "A light jacket for the wind, good walking shoes, water and sunscreen. Keep caps and phones secure on the windy rocks."],
      ["Users", "Coming as a group?", "School, college and corporate groups can book FreshUp, food, dormitory and jeeps together at RKM Travel Hub."],
      ["Car", "Getting here", "Ramakkalmedu is in Idukki district, about 75 km from Thekkady and 100 km from Munnar by road."],
    ],
    faqs: [
      ["What can I do in Ramakkalmedu in one day?", "See the sunrise, visit the Ramakkal rock viewpoint and the Kuravan–Kurathi statue, walk the windmill ridges, take an off-road jeep safari to Amappara (Tortoise Rock) and end with the sunset. RKM Travel Hub can help with FreshUp, food, jeeps and an overnight stay."],
      ["Is one day enough for Ramakkalmedu?", "Yes, one full day covers the main viewpoints, windmills and a jeep safari. Stay overnight if you want both sunset and sunrise."],
      ["Where can tourist groups freshen up in Ramakkalmedu?", `RKM Travel Hub has FreshUp rooms, toilets, a café and bus and van support. Call or WhatsApp ${PHONE}.`],
      ["How far is Ramakkalmedu?", DIST],
    ],
    wa: "Hi RKM Travel Hub! I'm planning a day at Ramakkalmedu.\n\nDate:\nNumber of people:\nNeed (FreshUp / food / jeep safari / stay):",
  },
};

export const guideSlugs = Object.keys(guides);
