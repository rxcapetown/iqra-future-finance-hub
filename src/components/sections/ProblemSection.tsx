
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, FileText, Users } from 'lucide-react';

export function ProblemSection() {
  return (
    <section id="problem" className="py-24 px-6 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            You make it. Will you get paid?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Manufacturers often buy materials and run production weeks or months before the customer pays
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-red-200 dark:border-red-800">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Buyer failure</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                A customer enters insolvency while your goods are shipped or in production, and your invoice joins the queue of unsecured creditors.
              </p>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Exposed terms</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Open account and long payment periods leave you carrying the risk, with little to fall back on if the buyer stops paying.
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200 dark:border-orange-800">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Signals spread out</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Filings, store closures, leadership changes and late payments sit in different places, often in another country and language.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
