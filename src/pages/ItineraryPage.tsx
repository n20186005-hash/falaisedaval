import { useTranslation } from "react-i18next";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { buildLocalizedPath, ITINERARY_PATH, languageConfig, resolveSiteLanguage, type SiteLanguage } from "@/lib/site";
import fr from "@/lib/itinerary-fr.json";
import en from "@/lib/itinerary-en.json";
import de from "@/lib/itinerary-de.json";
import zhHant from "@/lib/itinerary-zh-hant.json";

const copy = { fr, en, de, "zh-Hant": zhHant };
const trailPath = "/sentier-panoramique-falaise-daval";
const safetyPath = "/acces-securite-falaise-daval";
const comparePath = "/falaise-damont-ou-daval";

const sources = [
  "https://www.lehavre-etretat-tourisme.com/decouvrir/les-incontournables/decouvrir-etretat/les-falaises-detretat/",
  "https://www.lehavre-etretat-tourisme.com/infos-pratiques/venir-a-etretat/",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/le-clos-lupin-maison-maurice-leblanc_TFOPCUNORM00FS0008A/",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/ferme-eglise-notre-dame-de-l-assomption_TFOPCUNOR076V51IX4G/",
  "https://www.lehavreseinemetropole.fr/balades-et-randonnees/la-valleuse-dantifer",
  "https://etretatgarden.fr/tickets",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/chapelle-notre-dame-de-la-garde_TFOPCUNOR076V51IX6A/",
  "https://www.lehavre-etretat-tourisme.com/decouvrir/toutes-les-villes-et-villages/le-tilleul/",
  "https://bruneval42.com/le-memorial/",
  "https://www.lehavre-etretat-tourisme.com/fr/fiche/etretat/art-rivage-marche-couvert_TFON0012NOR076V51B52E/",
];

const routes = [
  { id: "heritage", color: "#924225", line: "M215 129 Q233 125 245 145 L273 155 Q294 151 302 131", road: "", points: [[215, 129], [245, 145], [273, 155], [302, 131]] },
  { id: "nature", color: "#2f6c3a", line: "M211 277 Q191 263 165 266 Q137 257 124 241", road: "M215 129 Q238 176 246 217 Q246 245 211 277", points: [[211, 277], [165, 266], [124, 241]] },
  { id: "coast", color: "#166481", line: "M215 129 Q199 133 191 148 Q179 169 161 175 Q148 189 127 197", road: "", points: [[191, 148], [161, 175], [127, 197]] },
  { id: "family", color: "#753d81", line: "M215 129 Q249 102 278 105 Q307 105 310 80 L320 58", road: "", points: [[215, 129], [310, 80], [320, 58]] },
  { id: "villages", color: "#7a5611", line: "", road: "M215 129 Q225 165 241 194 Q258 226 250 258 L241 306 Q193 323 151 339 T105 373", points: [[215, 129], [241, 306], [105, 373]] },
];

export function ItineraryLink() {
  const { i18n } = useTranslation();
  const lang = resolveSiteLanguage(i18n.language);

  return (
    <a className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border px-4 py-2 text-center font-medium underline underline-offset-4 focus-visible:outline focus-visible:outline-2 sm:w-auto" href={buildLocalizedPath(ITINERARY_PATH, lang)}>
      {copy[lang].label}
    </a>
  );
}

function RouteMap({ content }: { content: typeof fr }) {
  return (
    <figure className="grid min-w-0 gap-5 rounded-3xl border bg-card p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.7fr)]">
      <svg className="mx-auto block h-auto w-full max-w-[420px] rounded-2xl" viewBox="0 0 370 412" width="370" height="412" aria-labelledby="aval-map-title" role="img">
        <title id="aval-map-title">{content.mapAlt}</title>
        <rect width="370" height="412" fill="#d8e5e8" />
        <path d="M346 0 Q315 34 318 67 Q303 103 279 99 Q226 101 205 121 Q195 132 183 141 Q171 156 151 166 Q132 184 113 190 Q104 206 112 222 Q100 244 71 263 Q54 278 47 308 Q46 347 14 366 L0 400 V412 H370 V0Z" fill="#f7eedb" stroke="#b3c2b8" strokeWidth="2" />
        <path d="M365 28 Q335 51 338 73 Q330 121 286 121 M209 182 Q192 200 171 219 M293 223 Q270 241 271 272 M91 304 Q70 330 66 347 M313 349 Q276 367 245 367" fill="none" stroke="#d7d4b6" strokeWidth="1.5" />
        <text x="23" y="74" fill="#2c5061" fontSize="14" fontStyle="italic">{content.sea}</text>
        <text x="255" y="184" fill="#414235" fontSize="15" fontWeight="700">{content.bay}</text>
        <text x="76" y="132" fill="#414235" fontSize="15" fontWeight="700">Aval</text>
        <text x="245" y="49" fill="#414235" fontSize="15" fontWeight="700">Amont</text>
        <text x="36" y="224" fill="#414235" fontSize="14" fontWeight="700">Antifer</text>
        <text x="252" y="309" fill="#414235" fontSize="14" fontWeight="700">Le Tilleul</text>
        <text x="119" y="378" fill="#414235" fontSize="14" fontWeight="700">Bruneval</text>
        <text x="29" y="28" fill="#2c5061" textAnchor="middle" fontSize="13" fontWeight="700">{content.north}</text>
        <path d="M29 48V34m-4 5 4-5 4 5" fill="none" stroke="#2c5061" strokeWidth="2" />
        {routes.map((route) => (
          <g key={route.id} fill="none" stroke={route.color} strokeWidth="3" strokeLinecap="round">
            {route.road && <path d={route.road} strokeDasharray="9 5 2 5" />}
            {route.line && <path d={route.line} strokeDasharray="3 6" />}
          </g>
        ))}
        {routes.flatMap((route) => route.points.map(([x, y], index) => {
          if (x === 215 && y === 129) return null;
          return (
            <g key={route.id + index}>
              <circle cx={x} cy={y} r="8.5" fill={route.color} stroke="#fff" />
              <text x={x} y={y} dy=".32em" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">{index + 1}</text>
            </g>
          );
        }))}
        <circle cx="215" cy="129" r="9" fill="#333c3c" stroke="#fff" />
        <text x="215" y="129" dy=".32em" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">1</text>
      </svg>
      <figcaption className="min-w-0 self-center px-2 pb-2">
        <ul className="space-y-2">
          {content.routes.map((route, index) => (
            <li key={routes[index].id}>
              <a className="flex min-h-11 items-center gap-3 rounded-md underline underline-offset-4 focus-visible:outline focus-visible:outline-2" href={`#${routes[index].id}`}>
                <span aria-hidden="true" style={{ backgroundColor: routes[index].color }} className="h-3 w-3 shrink-0 rounded-full ring-1 ring-foreground/30" />
                {route.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-2">
            <svg viewBox="0 0 28 4" width="28" height="4" aria-hidden="true"><path d="M1 2H27" stroke="currentColor" strokeWidth="2" strokeDasharray="2 4" /></svg>{content.walk}
          </span>
          <span className="inline-flex items-center gap-2">
            <svg viewBox="0 0 28 4" width="28" height="4" aria-hidden="true"><path d="M1 2H27" stroke="currentColor" strokeWidth="2" strokeDasharray="7 4 2 4" /></svg>{content.road}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function ItineraryPage() {
  const { i18n } = useTranslation();
  const lang = resolveSiteLanguage(i18n.language);
  const content = copy[lang];
  const local = (path: string) => buildLocalizedPath(path, lang);
  const existingStops: Record<string, string> = {
    "heritage-0": "/map",
    "coast-0": trailPath,
    "family-0": "/map",
    "family-2": comparePath,
    "villages-0": "/map",
  };

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 text-foreground sm:px-6 sm:py-14">
      <SEOHead title={content.title} description={content.description} pagePath={ITINERARY_PATH} type="article" />
      <header className="space-y-6">
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a href={local("/")} className="font-semibold underline underline-offset-4">Falaise d’Aval</a>
          {(Object.keys(languageConfig) as SiteLanguage[]).map((language) => (
            <a key={language} href={buildLocalizedPath(ITINERARY_PATH, language)} hrefLang={languageConfig[language].htmlLang} lang={languageConfig[language].htmlLang} aria-current={language === lang ? "page" : undefined} className="inline-flex min-h-11 items-center underline underline-offset-4">
              {languageConfig[language].label}
            </a>
          ))}
        </nav>
        <h1 className="text-4xl leading-tight sm:text-5xl">{content.heading}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{content.intro}</p>
        <nav className="flex flex-wrap gap-3">
          <Button asChild variant="outline" className="min-h-12 w-full whitespace-normal text-center sm:w-auto"><a href={local(safetyPath)}>{content.safety}</a></Button>
          <Button asChild variant="outline" className="min-h-12 w-full whitespace-normal text-center sm:w-auto"><a href={local(trailPath)}>{content.trail}</a></Button>
        </nav>
      </header>
      <section className="mt-9" aria-labelledby="itinerary-map">
        <h2 className="mb-3 text-2xl" id="itinerary-map">{content.map}</h2>
        <RouteMap content={content} />
      </section>
      <section className="mt-10 space-y-5" aria-labelledby="itinerary-routes">
        <h2 className="text-2xl" id="itinerary-routes">{content.options}</h2>
        {content.routes.map((route, index) => {
          const { id, color } = routes[index];
          return (
            <section key={id} id={id} className="scroll-mt-5 rounded-3xl border bg-card p-4 sm:p-6" aria-labelledby={`${id}-title`}>
              <h3 id={`${id}-title`} className="flex items-center gap-2 text-2xl">
                <span style={{ backgroundColor: color }} aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full ring-1 ring-foreground/30" />{route.name}
              </h3>
              <p className="mt-2 font-medium">{route.duration}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{route.intro}</p>
              <ol className="my-5 list-decimal space-y-4 pl-6">
                {route.stops.map(([name, timing, details], stop) => {
                  const relatedPath = existingStops[`${id}-${stop}`];
                  return (
                    <li key={name} className="pl-1">
                      <h4 className="font-semibold">{relatedPath ? <a className="underline underline-offset-4" href={local(relatedPath)}>{name}</a> : name}</h4>
                      <p className="text-sm text-muted-foreground">{timing}</p>
                      <p className="mt-1 leading-relaxed">{details}</p>
                    </li>
                  );
                })}
              </ol>
              <div className="rounded-xl border bg-background p-4">
                <h4 className="font-semibold">{content.plan}</h4>
                <p className="mt-1 leading-relaxed">{route.tip}</p>
                {id === "family" && <Button asChild variant="default" className="mt-3 min-h-12 w-full whitespace-normal text-center sm:w-auto"><a href={sources[5]}>{content.sourceLabels[5]}</a></Button>}
              </div>
            </section>
          );
        })}
      </section>
      <section className="mt-10" aria-labelledby="itinerary-planning">
        <h2 className="text-2xl" id="itinerary-planning">{content.planning}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {content.tips.map(([title, details]) => (
            <div key={title} className="rounded-2xl border bg-card p-4 leading-relaxed"><h3 className="font-semibold">{title}</h3><p className="mt-2">{details}</p></div>
          ))}
        </div>
      </section>
      <section className="mt-10" aria-labelledby="itinerary-faq">
        <h2 className="text-2xl" id="itinerary-faq">{content.questions}</h2>
        <dl className="mt-4 space-y-5">
          {content.faq.map(([question, answer]) => <div key={question}><dt className="font-semibold">{question}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{answer}</dd></div>)}
        </dl>
      </section>
      <footer className="mt-10 border-t pt-6" aria-labelledby="itinerary-sources">
        <h2 className="text-2xl" id="itinerary-sources">{content.sources}</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {sources.map((source, index) => <li key={source}><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={source}>{content.sourceLabels[index]}</a></li>)}
        </ul>
        <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 underline underline-offset-4">
          <a href={local("/")}>Falaise d’Aval</a><a href={local(comparePath)}>{content.compare}</a><a href={local(safetyPath)}>{content.safety}</a>
        </nav>
      </footer>
    </main>
  );
}
