import { FOUNDATION_INFO } from '../data/campaign';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#EFECE5] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-300/80">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold text-stone-950">
              {FOUNDATION_INFO.name}
            </p>
            <p className="mt-1 text-sm text-stone-600">{FOUNDATION_INFO.tagline}</p>
            <p className="mt-3 text-xs text-stone-600 leading-relaxed max-w-md">
              Intern-led community fundraising page for Task 4. All monetary contributions are paid
              directly to InAmigos Foundation’s verified UPI ID and ICICI Bank account.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-stone-500">Verified Payment Details</p>
            <dl className="mt-2.5 space-y-1.5 text-sm text-stone-800">
              <div>
                <dt className="inline text-stone-500">UPI ID: </dt>
                <dd className="inline font-mono font-medium">{FOUNDATION_INFO.upiId}</dd>
              </div>
              <div>
                <dt className="inline text-stone-500">Account No: </dt>
                <dd className="inline font-mono">{FOUNDATION_INFO.bankAccountNumber}</dd>
              </div>
              <div>
                <dt className="inline text-stone-500">IFSC: </dt>
                <dd className="inline font-mono">{FOUNDATION_INFO.ifscCode}</dd>
              </div>
              <div>
                <dt className="inline text-stone-500">Email: </dt>
                <dd className="inline">
                  <a
                    href={`mailto:${FOUNDATION_INFO.email}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {FOUNDATION_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-stone-500">Official Social Handles</p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-stone-700">
              {FOUNDATION_INFO.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-stone-950 underline-offset-4 hover:underline transition-colors"
                  >
                    {social.label}: <span className="font-medium">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-500">
          <p>Be Proud. Be Impactful. Be InAmigos.</p>
          <p>Every small contribution helps protect animals and empower young learners.</p>
        </div>
      </div>
    </footer>
  );
}
