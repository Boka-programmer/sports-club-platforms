import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import SiteHeader from "../components/SiteHeader";

const athletes = [
  {
    slug: "arnold-schwarzenegger",
    name: "Арнольд Шварценеггер",
    category: "Бодібілдинг",
    highlight: "7 титулів «Містер Олімпія»",
    image: "Arnold%20Schwarzenegger%20portrait.jpg",
    intro: "Австрійсько-американський бодібілдер, актор і громадський діяч, який став однією з найвідоміших постатей у світі силового спорту.",
    paragraphs: [
      "Шварценеггер почав тренуватися ще підлітком і вже у 20 років здобув титул «Містер Всесвіт». Його цілеспрямованість і новаторський підхід до тренувань допомогли популяризувати бодібілдинг у всьому світі.",
      "Він сім разів перемагав у конкурсі «Містер Олімпія» — з 1970 до 1975 року та ще раз у 1980-му. Після завершення спортивної кар’єри Арнольд зберіг вплив на фітнес-культуру через книги, виступи та власні ініціативи.",
      "Згодом він побудував успішну кар’єру в кіно, а пізніше — у громадській діяльності. Його історія показує, як чітка мета, послідовна праця та готовність починати нове можуть відкрити різні шляхи до успіху.",
    ],
    quote: "Довіряйте собі. Не бійтеся зазнати невдачі. Працюйте якнайнаполегливіше.",
    quoteSource: "https://news.emory.edu/emory-report-archive/stories/2010/05/17/commencement_keynote.html",
  },
  {
    slug: "jean-claude-van-damme",
    name: "Жан-Клод Ван Дамм",
    category: "Бойові мистецтва",
    highlight: "Карате та кікбоксинг",
    image: "JeanClaudeVanDamme.jpg",
    intro: "Бельгійський майстер бойових мистецтв і актор, який познайомив мільйони глядачів із видовищною технікою карате та кікбоксингу.",
    paragraphs: [
      "Ван Дамм почав займатися карате в дитинстві, а згодом тренувався також у кікбоксингу та балеті. У 1970-х роках він виступав на змаганнях із карате та повноконтактного бою.",
      "Його спортивна підготовка стала основою кінокар’єри: фільми «Кривавий спорт» і «Кікбоксер» зробили його одним із найвідоміших героїв бойовиків свого покоління.",
      "Успіх прийшов не миттєво: після переїзду до США він роками шукав нагоду потрапити в кіно. Дисципліна, фізична підготовка та наполегливість допомогли йому перетворити спортивний досвід на впізнаваний стиль на екрані.",
    ],
    quote: "У дитинстві я був худорлявим і негнучким, тож мусив багато працювати, щоб досягти того, ким став.",
    quoteSource: "https://www.coachweb.com/exercises/celebrity-workouts/2116/jean-claude-van-damme-expendables-2-interview",
  },
  {
    slug: "mike-tyson",
    name: "Майк Тайсон",
    category: "Бокс",
    highlight: "Наймолодший чемпіон світу у важкій вазі",
    image: "Mike%20Tyson.jpg",
    intro: "Американський боксер, відомий вибуховою швидкістю, потужними ударами та стрімким шляхом до титулу чемпіона світу у важкій вазі.",
    paragraphs: [
      "Тайсон став професіоналом у 1985 році. У 20 років він здобув титул чемпіона світу у важкій вазі й став наймолодшим боксером, якому це вдалося.",
      "У 1987 році він об’єднав основні чемпіонські пояси та став беззаперечним чемпіоном світу. Його агресивний стиль і робота корпусом зробили Тайсона однією з найвпізнаваніших постатей в історії боксу.",
      "Його кар’єра нагадує, що змагання перевіряють не лише план, а й здатність швидко пристосуватися до обставин. Тайсон залишається знаковою фігурою боксу завдяки рідкісному поєднанню швидкості, сили та впевненості в ринзі.",
    ],
    quote: "У кожного є план, доки його вперше не вдарять.",
    quoteSource: "https://quoteinvestigator.com/2021/08/25/plans-hit/",
  },
  {
    slug: "lionel-messi",
    name: "Ліонель Мессі",
    category: "Футбол",
    highlight: "Чемпіон світу та володар «Золотого м’яча»",
    image: "Lionel%20Messi.jpg",
    intro: "Аргентинський футболіст, чемпіон світу та один із найрезультативніших гравців в історії футболу.",
    paragraphs: [
      "Мессі виріс у Росаріо та з юних років вирізнявся технікою, дриблінгом і точністю ударів. Більшу частину клубної кар’єри він провів у «Барселоні», з якою здобув численні національні та європейські трофеї.",
      "У складі збірної Аргентини він виграв Кубок Америки 2021 року та чемпіонат світу 2022 року. Його кар’єра стала прикладом стабільності й майстерності на найвищому рівні.",
      "Ще підлітком Мессі залишив рідне місто, щоб розвиватися у футбольній академії в Іспанії. За роки кар’єри він пройшов шлях від талановитого юнака до капітана збірної, а його гра поєднує індивідуальну майстерність із умінням створювати моменти для команди.",
    ],
    quote: "За свою мрію треба боротися. Треба жертвувати й наполегливо працювати, щоб її досягти.",
    quoteSource: "https://www.dawn.com/news/amp/1034593",
  },
  {
    slug: "cristiano-ronaldo",
    name: "Кріштіану Роналду",
    category: "Футбол",
    highlight: "Чемпіон Європи та рекордсмен",
    image: "Cristiano%20Ronaldo.jpg",
    intro: "Португальський футболіст, відомий атлетизмом, результативністю та довгою кар’єрою на вершині світового футболу.",
    paragraphs: [
      "Роналду розпочав професійну кар’єру в лісабонському «Спортінгу», а згодом виступав за провідні клуби Європи. Він здобув численні чемпіонські титули та перемоги в Лізі чемпіонів.",
      "У 2016 році разом зі збірною Португалії він став чемпіоном Європи. Роналду відомий дисципліною, потужним ударом і здатністю забивати впродовж багатьох сезонів.",
      "Його шлях від острова Мадейра до капітана національної збірної вимагав постійного вдосконалення. Роналду неодноразово говорив про важливість тренувань і бажання покращувати кожен аспект своєї гри — принцип, який допоміг йому зберігати високий рівень протягом багатьох років.",
    ],
    quote: "Завжди важливо добре грати й працювати дедалі наполегливіше.",
    quoteSource: "https://www.uefa.com/uefaeuro/history/news/0254-0d7e09823c4c-51e5fb13da72-1000--cristiano-ronaldo-answers-your-questions/",
  },
  {
    slug: "pele",
    name: "Пеле",
    category: "Футбол",
    highlight: "Триразовий чемпіон світу",
    image: "Pele%20by%20John%20Mathew%20Smith.jpg",
    intro: "Бразильський футболіст, якого вважають однією з найвидатніших постатей в історії гри.",
    paragraphs: [
      "Пеле прославився ще підлітком у клубі «Сантос», де провів більшу частину клубної кар’єри. Його вирізняли техніка, швидкість, бачення поля та вміння забивати обома ногами.",
      "У складі збірної Бразилії Пеле тричі виграв чемпіонат світу — у 1958, 1962 і 1970 роках. Він став глобальним символом футболу та допоміг зробити цю гру популярною в усьому світі.",
      "Він поєднував результативність із видовищною грою та надихав цілі покоління футболістів. Пеле став першим справжнім глобальним послом футболу: його ім’я знали далеко за межами стадіонів і Бразилії.",
    ],
    quote: "Сподіваюся, одного дня ми зможемо грати у футбол разом на небесах.",
    quoteSource: "https://www.philstar.com/sports/2020/11/26/2059595/pele-messi-lead-tributes-football-world-mourns-diego-maradona",
  },
];

const imageUrl = (file: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}`;

export default function Legends() {
  const { athlete } = useParams();
  const selectedAthlete = athletes.find((item) => item.slug === athlete);

  if (selectedAthlete) {
    return (
      <div className="legends-page">
        <SiteHeader club={null} />
        <main className="legend-bio">
          <Link className="legend-back" to="/legends"><ArrowLeft size={17} /> Усі легенди</Link>
          <div className="legend-bio-grid">
            <img className="legend-bio-image" src={imageUrl(selectedAthlete.image)} alt={selectedAthlete.name} />
            <article>
              <span className="eyebrow"><Trophy size={15} /> ЛЕГЕНДА · {selectedAthlete.category.toUpperCase()}</span>
              <h1>{selectedAthlete.name}<span>.</span></h1>
              <p className="legend-lead">{selectedAthlete.intro}</p>
              <h2>Шлях до вершин</h2>
              {selectedAthlete.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <blockquote className="legend-quote">
                <p>«{selectedAthlete.quote}»</p>
                <cite>— {selectedAthlete.name}</cite>
                <a href={selectedAthlete.quoteSource} target="_blank" rel="noreferrer">Джерело цитати</a>
              </blockquote>
            </article>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="legends-page">
      <SiteHeader club={null} />
      <main className="legends-content">
        <span className="eyebrow"><Trophy size={15} /> ІСТОРІЇ, ЩО НАДИХАЮТЬ</span>
        <h1>Легенди спорту<span>.</span></h1>
        <p>Видатні спортсмени, їхні досягнення та історії, які надихають на нові перемоги.</p>
        <div className="legend-grid">
          {athletes.map((item) => (
            <Link className="legend-card" to={`/legends/${item.slug}`} key={item.slug}>
              <div className="legend-card-image">
                <img src={imageUrl(item.image)} alt={item.name} loading="lazy" />
              </div>
              <div className="legend-card-copy">
                <span>{item.category.toUpperCase()} · {item.highlight.toUpperCase()}</span>
                <h2>{item.name}</h2>
                <p>{item.intro}</p>
                <strong>Читати біографію <ArrowRight size={17} /></strong>
              </div>
            </Link>
          ))}
        </div>
        <Link className="button button-ghost legend-home-link" to="/"><ArrowLeft size={18} /> На головну</Link>
      </main>
    </div>
  );
}
