import type { Milestone } from "../types";
import {
  faBanSmoking,
  faBed,
  faBrain,
  faCalendarCheck,
  faCrown,
  faDroplet,
  faFaceSmile,
  faHeadSideCough,
  faHeart,
  faHeartPulse,
  faHourglassHalf,
  faHourglassStart,
  faIdBadge,
  faLungs,
  faMountain,
  faMugHot,
  faPersonRunning,
  faRibbon,
  faShieldHalved,
  faTooth,
  faUtensils,
  faWater,
  faWind,
} from "@fortawesome/free-solid-svg-icons";

export const milestones: Milestone[] = [
  {
    time: { minutes: 20 },
    title: "Heart rate",
    icon: faHeartPulse,
    description:
      "Your heart rate and blood pressure are already dropping back toward normal.",
    source:
      "https://www.cancer.org/cancer/risk-prevention/tobacco/benefits-of-quitting-smoking-over-time.html",
  },
  {
    time: { hours: 1 },
    title: "First waves",
    icon: faWater,
    description:
      "You've ridden out your first cravings. Each one peaks within 3–5 minutes, then fades.",
    source:
      "https://www.jhah.com/en/health-wellbeing/ramadan-health-guide/preparing-for-eid-life-after-ramadan/nicotine-withdrawal-symptoms-timeline-and-how-to-cope/",
  },
  {
    time: { hours: 2 },
    title: "Nicotine levels",
    icon: faDroplet,
    description: "About 50% of the nicotine has left your blood.",
    source: "https://www.medicalnewstoday.com/articles/323012",
  },
  {
    time: { hours: 4 },
    title: "Withdrawal starts",
    icon: faHourglassStart,
    description:
      "Restless or irritable? That's withdrawal starting, and it's temporary: it peaks around day 3 and mostly fades within 3–4 weeks.",
    source: "https://www.medicalnewstoday.com/articles/323012",
  },
  {
    time: { hours: 8 },
    title: "Oxygen",
    icon: faDroplet,
    description:
      "The carbon monoxide in your blood is down 50% and your oxygen levels are recovering.",
    source: "https://www.nhs.uk/better-health/quit-smoking/",
  },
  {
    time: { hours: 12 },
    title: "Oxygen normal",
    icon: faDroplet,
    description: "The oxygen level in your blood is back to normal.",
    source: "https://valeofyorkccg.nhs.uk/seecmsfile/?id=1488",
  },
  {
    time: { hours: 24 },
    title: "Clean breath",
    icon: faWind,
    description:
      "A carbon monoxide breath test would now read as a non-smoker (0–6 ppm). Your heart attack risk starts to fall.",
    source: "https://jmir.org/2020/10/e22811",
  },
  {
    time: { hours: 36 },
    title: "Caffeine",
    icon: faMugHot,
    description:
      "Your liver now breaks down caffeine more slowly, about halfway to its new, slower rate. Coffee hits harder and lasts longer, so try a smaller cup if you feel jittery.",
    source: "https://doi.org/10.1016/j.clpt.2004.04.003",
  },
  {
    time: { hours: 48 },
    title: "Taste & smell",
    icon: faUtensils,
    description:
      "Food tastes better and smells are sharper. Your lungs are starting to clear out mucus.",
    source: "https://www.nhs.uk/better-health/quit-smoking/",
  },
  {
    time: { hours: 72 },
    title: "Nicotine-free",
    icon: faBanSmoking,
    description:
      "0% nicotine left in your blood. Breathing gets easier as your airways relax. This is usually the toughest day.",
    source:
      "https://www.cancer.org/cancer/risk-prevention/tobacco/benefits-of-quitting-smoking-over-time.html",
  },
  {
    time: { days: 4 },
    title: "Past the peak",
    icon: faMountain,
    description: "Withdrawal has stopped getting worse. It's easier from here.",
    source:
      "https://acibademinternational.com/blog/what-does-withdrawal-feel-like-week-by-week-in-a-smoking-cessation-program/",
  },
  {
    time: { days: 5 },
    title: "Gums",
    icon: faTooth,
    description:
      "Blood flow to your gums is coming back. They may bleed a bit more when you brush for a few weeks; that's healing, not damage.",
    source: "https://doi.org/10.1038/sj.bdj.2016.914",
  },
  {
    time: { weeks: 1 },
    title: "Riskiest week",
    icon: faShieldHalved,
    description:
      "Most relapses happen in the first 8 days, and you're nearly through them.",
    source:
      "https://cdn.clinicaltrials.gov/large-docs/67/NCT04055467/Prot_SAP_000.pdf",
  },
  {
    time: { days: 10 },
    title: "Taste cells",
    icon: faUtensils,
    description:
      "Many of your taste receptor cells have been replaced since your last cigarette. They only live about 10–14 days.",
    source:
      "https://www.foodingredientsfirst.com/news/living-taste-cells-produced-outside-the-body-study.html",
  },
  {
    time: { weeks: 2 },
    title: "Week 2",
    icon: faShieldHalved,
    description:
      "A completely smoke-free week 2 is one of the strongest signs you'll quit for good.",
    source: "https://doi.org/10.1001/jama.1994.03510320029025",
  },
  {
    time: { weeks: 3 },
    title: "Sleep",
    icon: faBed,
    description: "Sleep problems from withdrawal have usually settled by now.",
    source:
      "https://www.jhah.com/en/health-wellbeing/ramadan-health-guide/preparing-for-eid-life-after-ramadan/nicotine-withdrawal-symptoms-timeline-and-how-to-cope/",
  },
  {
    time: { weeks: 4 },
    title: "28 days",
    icon: faCalendarCheck,
    description:
      "Most withdrawal is behind you, and you're now 5× more likely to quit for good.",
    source:
      "https://www.gov.uk/government/news/95-of-ex-smokers-see-positive-changes-soon-after-quitting",
  },
  {
    time: { weeks: 5 },
    title: "Circulation",
    icon: faHeartPulse,
    description: "Blood flows to your heart and muscles more easily.",
    source:
      "https://www.cancer.org/cancer/risk-prevention/tobacco/benefits-of-quitting-smoking-over-time.html",
  },
  {
    time: { weeks: 6 },
    title: "Mental health",
    icon: faFaceSmile,
    description:
      "Anxiety, low mood and stress are lower than when you smoked, by about as much as antidepressant treatment would achieve.",
    source: "https://doi.org/10.1136/bmj.g1151",
  },
  {
    time: { months: 2 },
    title: "Stamina",
    icon: faPersonRunning,
    description:
      "Running, stairs and exercise feel easier as your lungs work better.",
    source: "https://111.wales.nhs.uk/livewell/quitsmokingtimeline/",
  },
  {
    time: { months: 3 },
    title: "Reward system",
    icon: faBrain,
    description:
      "Your brain's capacity to make dopamine, about 15–20% lower while you smoked, is back to normal.",
    source: "https://doi.org/10.1016/j.biopsych.2015.11.009",
  },
  {
    time: { months: 4 },
    title: "Nicotine receptors",
    icon: faBrain,
    description:
      "The extra nicotine receptors your brain built while you smoked are back to non-smoker levels.",
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2796827",
  },
  {
    time: { months: 6 },
    title: "Lung function",
    icon: faLungs,
    description: "Your lung function is improving, by up to 10% by month 9.",
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5466643/table/Tab1",
  },
  {
    time: { months: 8 },
    title: "Cough",
    icon: faHeadSideCough,
    description: "Coughing and shortness of breath are clearly reduced.",
    source:
      "https://www.lung.org/quit-smoking/i-want-to-quit/benefits-of-quitting",
  },
  {
    time: { months: 10 },
    title: "Lung cleaners",
    icon: faLungs,
    description:
      "The tiny hairs that sweep your lungs (cilia) are working again. They clear mucus better, which means fewer chest infections.",
    source:
      "https://www.cancer.org/content/dam/cancer-org/online-documents/en/pdf/flyers/how-your-body-recovers-after-quitting-smoking.pdf",
  },
  {
    time: { years: 1 },
    title: "Heart disease",
    icon: faHeart,
    description:
      "The extra coronary heart disease risk from smoking is down 50%.",
    source:
      "https://www.lung.org/quit-smoking/i-want-to-quit/benefits-of-quitting",
  },
  {
    time: { months: 18 },
    title: "New identity",
    icon: faIdBadge,
    description: "A year and a half smoke-free. You're a non-smoker now.",
    source: "", // motivational, no clinical source
  },
  {
    time: { years: 2 },
    title: "Heart attack",
    icon: faHeart,
    description: "Your heart attack risk has dropped dramatically.",
    source:
      "https://www.cancer.org/content/dam/cancer-org/online-documents/en/pdf/flyers/how-your-body-recovers-after-quitting-smoking.pdf",
  },
  {
    time: { years: 3 },
    title: "Stroke",
    icon: faBrain,
    description: "Your stroke risk is about 44% lower.",
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8821532",
  },
  {
    time: { years: 4 },
    title: "Life expectancy",
    icon: faHourglassHalf,
    description:
      "You've gained at least half of the extra life that quitting gives you.",
    source:
      "https://utoronto.ca/news/quitting-smoking-any-age-brings-big-health-benefits-fast-study",
  },
  {
    time: { years: 5 },
    title: "Mouth & throat",
    icon: faRibbon,
    description: "Your risk of mouth, throat and voice-box cancer is down 50%.",
    source:
      "https://www.cancer.org/content/dam/cancer-org/online-documents/en/pdf/flyers/how-your-body-recovers-after-quitting-smoking.pdf",
  },
  {
    time: { years: 10 },
    title: "Cancer risk",
    icon: faRibbon,
    description:
      "Your risk of dying from lung cancer is down 50%, your bladder cancer risk is down 50%, and your risk of kidney, larynx, pancreas and cervical cancer is lower too.",
    source:
      "https://www.lung.org/quit-smoking/i-want-to-quit/benefits-of-quitting",
  },
  {
    time: { years: 15 },
    title: "Heart, fully",
    icon: faHeart,
    description: "Your heart disease risk is the same as a non-smoker's.",
    source:
      "https://www.lung.org/quit-smoking/i-want-to-quit/benefits-of-quitting",
  },
  {
    time: { years: 20 },
    title: "Survival",
    icon: faCrown,
    description:
      "Your overall survival is like that of someone who never smoked.",
    source:
      "https://utoronto.ca/news/quitting-smoking-any-age-brings-big-health-benefits-fast-study",
  },
];
