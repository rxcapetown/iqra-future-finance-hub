const timeline = [
  { date: 'March 2015', event: 'BHS, a loss-making UK retailer, is sold for £1.', source: 'City A.M.', url: 'https://www.cityam.com/?p=2071806' },
  { date: 'February-March 2016', event: 'BHS seeks deep rent cuts through a company voluntary arrangement, which creditors back.', source: 'IBTimes UK', url: 'https://www.ibtimes.co.uk/bhs-enters-administration-timeline-high-street-retailers-88-year-history-1556610' },
  { date: 'March 2016', event: 'The arrangement papers show BHS needs new funding to keep trading.', source: 'Addleshaw Goddard', url: 'https://www.addleshawgoddard.com/globalassets/insights/retail-and-consumer/bang-goes-bhs.pdf' },
  { date: '25 April 2016', event: 'BHS enters administration.', source: 'The Gazette', url: 'https://thegazette.co.uk/notice/2531126' },
];

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-16 px-6 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">We have lived this</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            From our founder's own experience of the BHS collapse.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-lg">
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Before</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>A family-run garment factory in Gazipur, Bangladesh</li>
                <li>$30M annual turnover, 1,800 employees</li>
                <li>BHS was a marquee client, about 15% of revenue</li>
                <li>Large orders on 90-day payment terms, without credit insurance</li>
              </ul>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">After</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>BHS entered administration in April 2016</li>
                <li>£1.2M of goods never paid for</li>
                <li>350 workers laid off</li>
                <li>The factory was nearly bankrupted</li>
              </ul>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">What was public at the time</h3>
          <ol className="space-y-6 border-l-2 border-blue-200 dark:border-blue-800 pl-6">
            {timeline.map((item) => (
              <li key={item.date}>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{item.date}</p>
                <p className="text-slate-700 dark:text-slate-300">{item.event}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 underline">
                  {item.source}
                </a>
              </li>
            ))}
          </ol>

          <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">What a supplier could have done</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Before taking the next order: ask for a deposit or letter of credit, check credit insurance cover,
              shorten payment terms, or limit how much was owed at any one time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
