
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Cookie,
  Database,
  FileCheck2,
  Globe2,
  LockKeyhole,
  Mail,
  MessageSquareText,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import Link from "next/link";

const sections = [
  { id: "introduction", title: "Introduction", icon: ShieldCheck },
  { id: "information-we-collect", title: "Information We Collect", icon: Database },
  { id: "account-information", title: "Account Information", icon: UserCheck },
  { id: "business-data", title: "Business & Customer Data", icon: BriefcaseBusiness },
  { id: "reviews", title: "Google Reviews & Reputation", icon: CheckCircle2 },
  { id: "whatsapp", title: "WhatsApp & Messaging Data", icon: MessageSquareText },
  { id: "ai-data", title: "AI & Automated Processing", icon: Bot },
  { id: "payment-data", title: "Payment & Billing Information", icon: FileCheck2 },
  { id: "cookies", title: "Cookies & Analytics", icon: Cookie },
  { id: "how-we-use", title: "How We Use Information", icon: Sparkles },
  { id: "sharing", title: "How We Share Information", icon: Globe2 },
  { id: "third-party", title: "Third-Party Services", icon: ArrowUpRight },
  { id: "retention", title: "Data Retention", icon: Server },
  { id: "security", title: "Data Security", icon: LockKeyhole },
  { id: "rights", title: "Your Privacy Rights", icon: UserCheck },
  { id: "children", title: "Children's Privacy", icon: ShieldCheck },
  { id: "international", title: "International Data Transfers", icon: Globe2 },
  { id: "changes", title: "Changes to This Policy", icon: FileCheck2 },
  { id: "contact", title: "Contact Us", icon: Mail },
];

function SectionHeader({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
        <Icon size={12} strokeWidth={2.5} />
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
        {title}
      </h2>

      {description ? (
        <p className="mt-2 text-[11px] font-medium leading-relaxed text-slate-500 sm:text-xs">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function SectionCard({
  id,
  icon,
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5"
    >
      <SectionHeader
        icon={icon}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="space-y-4 text-[11px] font-medium leading-7 text-slate-600 sm:text-xs">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#3956BC]/10 text-[#3956BC]">
            <CheckCircle2 size={11} strokeWidth={2.5} />
          </span>

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-extrabold text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:scale-[0.98]"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Back to BrandSync
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-600">
              <LockKeyhole size={12} />
              Privacy
            </span>

          
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-5 sm:py-6">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">


          {/* Main Content */}
          <div className="space-y-4 xl:col-span-9">
            {/* Hero */}
            <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-200">
                    <LockKeyhole size={12} />
                    Privacy & Data
                  </div>

                  <h1 className="max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Privacy Policy
                  </h1>

                  <p className="mt-3 max-w-3xl text-xs font-medium leading-6 text-slate-300 sm:text-sm">
                    This Privacy Policy explains how Oktacon Softwares
                    collects, uses, stores, shares, and protects information
                    when you use BrandSync.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      <ShieldCheck size={12} />
                      BrandSync
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      <BriefcaseBusiness size={12} />
                      Oktacon Softwares
                    </span>
                  </div>
                </div>

         
              </div>
            </section>

            {/* Introduction */}
            <SectionCard
              id="introduction"
              icon={ShieldCheck}
              eyebrow="01 · Overview"
              title="Introduction"
            >
              <p>
                Welcome to <strong className="font-extrabold text-slate-900">BrandSync</strong>,
                an AI-powered brand growth and marketing automation platform
                operated by <strong className="font-extrabold text-slate-900">Oktacon Softwares</strong>
                ("Oktacon", "we", "us", or "our").
              </p>

              <p>
                This Privacy Policy explains how we collect, use, disclose,
                store, and protect information when you access or use the
                BrandSync website, web application, products, features,
                integrations, and related services (collectively, the
                "Services").
              </p>

              <p>
                By using BrandSync, you acknowledge that you have read and
                understood this Privacy Policy.
              </p>
            </SectionCard>

            <SectionCard
              id="information-we-collect"
              icon={Database}
              eyebrow="02 · Information"
              title="Information We Collect"
              description="The information we collect depends on how you interact with BrandSync and which features you use."
            >
              <p>We may collect the following categories of information:</p>

              <BulletList
                items={[
                  "Account and profile information such as name, email address, phone number, business name, and login information.",
                  "Business information such as business category, address, website, operating hours, branding assets, and business location information.",
                  "Customer and lead information that you or your business choose to store through BrandSync.",
                  "Review and reputation information obtained through supported third-party services or submitted by you.",
                  "Messaging and engagement information related to supported WhatsApp or other messaging workflows.",
                  "Usage, device, browser, IP address, log, diagnostic, and analytics information.",
                  "Billing and transaction information required to manage subscriptions and payments.",
                  "Content you upload, submit, generate, publish, or otherwise process through BrandSync.",
                ]}
              />
            </SectionCard>

            <SectionCard
              id="account-information"
              icon={UserCheck}
              eyebrow="03 · Account"
              title="Account Information"
            >
              <p>
                When you create a BrandSync account, we may collect information
                such as your name, email address, phone number, business name,
                account credentials, and other profile information you provide.
              </p>

              <p>
                We use this information to create and manage your account,
                authenticate you, provide customer support, communicate with
                you, secure the Services, and provide requested functionality.
              </p>
            </SectionCard>

            <SectionCard
              id="business-data"
              icon={BriefcaseBusiness}
              eyebrow="04 · Business Data"
              title="Business and Customer Data"
            >
              <p>
                BrandSync allows businesses to store and manage information
                related to their operations, customers, leads, bookings,
                campaigns, reviews, and marketing activities.
              </p>

              <p>
                Depending on the features you use, this may include names,
                email addresses, phone numbers, business information, customer
                interactions, appointment information, review information,
                preferences, notes, and other information you choose to enter
                into the platform.
              </p>

              <p>
                You are responsible for ensuring that you have the appropriate
                rights, permissions, notices, and lawful basis required to
                collect and process personal data that you submit to BrandSync.
              </p>
            </SectionCard>

            <SectionCard
              id="reviews"
              icon={CheckCircle2}
              eyebrow="05 · Reputation"
              title="Google Reviews and Reputation Data"
            >
              <p>
                If you connect BrandSync to supported Google or reputation
                features, BrandSync may process business profile information,
                review content, ratings, review responses, review metadata,
                location identifiers, and related analytics.
              </p>

              <p>
                The exact data available depends on the permissions granted to
                BrandSync and the APIs or services made available by Google or
                other third parties.
              </p>

              <p>
                We use this information to provide review management,
                analytics, review-response assistance, reputation insights, and
                other features you request.
              </p>

              <p>
                BrandSync does not claim ownership of third-party platform
                content that is processed through integrations.
              </p>
            </SectionCard>

            <SectionCard
              id="whatsapp"
              icon={MessageSquareText}
              eyebrow="06 · Messaging"
              title="WhatsApp and Messaging Data"
            >
              <p>
                Where you use WhatsApp or other messaging integrations,
                BrandSync may process business and customer contact information,
                message-related metadata, message content, templates,
                campaign information, delivery information, and automation
                settings.
              </p>

              <p>
                Your use of these integrations is also subject to the privacy
                practices, terms, and policies of the applicable messaging
                provider, including Meta or WhatsApp where applicable.
              </p>

              <p>
                You are responsible for obtaining any consent or permission
                required before using BrandSync to send customer communications.
              </p>
            </SectionCard>

            <SectionCard
              id="ai-data"
              icon={Bot}
              eyebrow="07 · AI"
              title="AI and Automated Processing"
            >
              <p>
                BrandSync uses artificial intelligence and automated systems to
                provide features such as review writing, review replies,
                campaign ideas, marketing recommendations, captions, content
                generation, and other business-assistance functions.
              </p>

              <p>
                Depending on the feature, information you submit may be
                processed by BrandSync and selected AI or infrastructure service
                providers to generate the requested output.
              </p>

              <p>
                We take reasonable steps to limit processing to what is
                necessary for the relevant feature, subject to the technical
                requirements of the Services and our third-party providers.
              </p>

              <p>
                You should not submit sensitive personal information to AI
                features unless the relevant feature expressly supports it and
                you are legally entitled to process that information.
              </p>
            </SectionCard>

            <SectionCard
              id="payment-data"
              icon={FileCheck2}
              eyebrow="08 · Billing"
              title="Payment and Billing Information"
            >
              <p>
                If you purchase a paid BrandSync plan, payment and billing
                information may be processed through third-party payment
                providers.
              </p>

              <p>
                Depending on the payment method, we may receive information such
                as transaction identifiers, payment status, billing name,
                billing address, subscription details, and limited payment
                information.
              </p>

              <p>
                BrandSync generally does not need to store your full credit or
                debit card number where payment processing is handled directly
                by a third-party payment provider.
              </p>
            </SectionCard>

            <SectionCard
              id="cookies"
              icon={Cookie}
              eyebrow="09 · Tracking"
              title="Cookies and Analytics"
            >
              <p>
                BrandSync may use cookies, local storage, pixels, SDKs, and
                similar technologies to provide core functionality, remember
                preferences, maintain sessions, improve performance, understand
                usage, and measure the effectiveness of our website and
                marketing.
              </p>

              <p>
                Depending on the technologies enabled on our website, we may use
                analytics providers such as Google Analytics or similar
                services.
              </p>

              <p>
                You can control certain browser-based cookies through your
                browser settings. Disabling certain cookies may affect some
                functionality.
              </p>

              <Link
                href="/cookies"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
              >
                View Cookie Policy
                <ArrowUpRight size={14} />
              </Link>
            </SectionCard>

            <SectionCard
              id="how-we-use"
              icon={Sparkles}
              eyebrow="10 · Purpose"
              title="How We Use Information"
            >
              <p>We may use information to:</p>

              <BulletList
                items={[
                  "Create, authenticate, and manage your BrandSync account.",
                  "Provide, operate, maintain, and improve BrandSync.",
                  "Process reviews, leads, business data, campaigns, and customer engagement workflows.",
                  "Provide AI-generated content and automated recommendations.",
                  "Process subscriptions, payments, renewals, and billing support.",
                  "Respond to customer support requests and communicate with you about the Services.",
                  "Monitor performance, diagnose errors, prevent fraud, and protect the security of the Services.",
                  "Understand how users interact with BrandSync and improve product design and functionality.",
                  "Comply with legal obligations and enforce our agreements.",
                  "Detect, investigate, and prevent abuse, security incidents, and unauthorized use.",
                ]}
              />
            </SectionCard>

            <SectionCard
              id="sharing"
              icon={Globe2}
              eyebrow="11 · Disclosure"
              title="How We Share Information"
            >
              <p>
                We do not sell your personal information in exchange for money.
              </p>

              <p>
                We may share information with service providers and partners
                where reasonably necessary to operate BrandSync, provide
                requested features, process payments, support communications,
                protect the Services, or comply with law.
              </p>

              <p>
                Depending on the features you use, recipients may include cloud
                infrastructure providers, analytics providers, AI providers,
                payment processors, communication providers, customer-support
                systems, and other technology providers.
              </p>

              <p>
                We may also disclose information when required by law, legal
                process, court order, governmental request, or to protect the
                rights, safety, security, and property of BrandSync, our users,
                or others.
              </p>
            </SectionCard>

            <SectionCard
              id="third-party"
              icon={ArrowUpRight}
              eyebrow="12 · Integrations"
              title="Third-Party Services"
            >
              <p>
                BrandSync may integrate with third-party services such as
                Google, WhatsApp/Meta, payment providers, calendar services,
                mapping providers, analytics services, AI providers, cloud
                infrastructure providers, and other external platforms.
              </p>

              <p>
                Third-party services may collect, process, or store information
                according to their own policies and terms.
              </p>

              <p>
                We recommend reviewing the privacy policies of any third-party
                service you connect to BrandSync.
              </p>
            </SectionCard>

            <SectionCard
              id="retention"
              icon={Server}
              eyebrow="13 · Storage"
              title="Data Retention"
            >
              <p>
                We retain information for as long as reasonably necessary to
                provide the Services, maintain accounts, fulfil contractual and
                legal obligations, resolve disputes, enforce agreements,
                prevent fraud, and maintain security.
              </p>

              <p>
                Retention periods may vary depending on the type of information,
                the purpose for which it was collected, account status, legal
                requirements, and operational needs.
              </p>

              <p>
                When information is no longer required, we may delete it,
                anonymize it, or securely dispose of it, subject to applicable
                legal and technical requirements.
              </p>
            </SectionCard>

            <SectionCard
              id="security"
              icon={LockKeyhole}
              eyebrow="14 · Protection"
              title="Data Security"
            >
              <p>
                We use reasonable technical and organizational measures designed
                to protect information against unauthorized access,
                modification, disclosure, loss, or destruction.
              </p>

              <p>
                Security measures may include access controls, authentication
                controls, encryption where appropriate, logging, monitoring,
                backups, infrastructure security, and internal security
                procedures.
              </p>

              <p>
                No internet-based service can guarantee absolute security.
                You are responsible for protecting your account credentials and
                using BrandSync in a secure manner.
              </p>
            </SectionCard>

            <SectionCard
              id="rights"
              icon={UserCheck}
              eyebrow="15 · Control"
              title="Your Privacy Rights"
            >
              <p>
                Depending on your location and applicable law, you may have
                rights regarding your personal information, which can include
                rights to:
              </p>

              <BulletList
                items={[
                  "Request access to personal information we hold about you.",
                  "Request correction of inaccurate or incomplete information.",
                  "Request deletion of information, subject to legal and operational requirements.",
                  "Request restriction or limitation of certain processing.",
                  "Object to certain processing activities where applicable.",
                  "Request a copy of certain information in a portable format where legally required.",
                  "Withdraw consent where processing is based on consent.",
                ]}
              />

              <p>
                Requests may be subject to verification and applicable legal
                limitations.
              </p>

              <p>
                To exercise a privacy right, contact us at{" "}
                <a
                  href="mailto:contact@oktacon.com"
                  className="font-extrabold text-[#3956BC] hover:underline"
                >
                  contact@oktacon.com
                </a>
                .
              </p>
            </SectionCard>

            <SectionCard
              id="children"
              icon={ShieldCheck}
              eyebrow="16 · Age"
              title="Children's Privacy"
            >
              <p>
                BrandSync is intended for businesses and business users. The
                Services are not directed toward children who are not legally
                permitted to use such services.
              </p>

              <p>
                We do not knowingly collect personal information from children
                in violation of applicable law.
              </p>
            </SectionCard>

            <SectionCard
              id="international"
              icon={Globe2}
              eyebrow="17 · Global Processing"
              title="International Data Transfers"
            >
              <p>
                Depending on the infrastructure and third-party services used,
                information may be processed or stored in countries other than
                the country where you live or operate.
              </p>

              <p>
                Where required by applicable law, we take reasonable steps to
                support appropriate safeguards for international data transfers.
              </p>
            </SectionCard>

            <SectionCard
              id="changes"
              icon={FileCheck2}
              eyebrow="18 · Updates"
              title="Changes to This Privacy Policy"
            >
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our Services, data practices, technology, legal
                requirements, or business operations.
              </p>

              <p>
                When material changes are made, we may provide notice through
                BrandSync, our website, email, or another reasonable method.
              </p>

              <p>
                The "Last Updated" date at the top of this page indicates when
                this Privacy Policy was most recently revised.
              </p>
            </SectionCard>

            {/* Contact */}
            <section
              id="contact"
              className="scroll-mt-24 rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5"
            >
              <SectionHeader
                icon={Mail}
                eyebrow="19 · Support"
                title="Contact Us"
                description="For privacy questions, data requests, or concerns about how BrandSync handles information, contact Oktacon Softwares."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:contact@oktacon.com"
                  className="group rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-all hover:border-slate-200 hover:bg-white active:scale-[0.98]"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
                    <Mail size={15} />
                  </div>

                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    Privacy Email
                  </p>

                  <p className="mt-1 text-xs font-extrabold text-slate-900">
                    contact@oktacon.com
                  </p>
                </a>

                <a
                  href="https://oktacon.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-all hover:border-slate-200 hover:bg-white active:scale-[0.98]"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
                    <Globe2 size={15} />
                  </div>

                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    Company Website
                  </p>

                  <p className="mt-1 text-xs font-extrabold text-slate-900">
                    oktacon.com
                  </p>
                </a>
              </div>

              <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="text-xs font-extrabold text-slate-900">
                  BrandSync
                </p>

                <p className="mt-1 text-[11px] font-medium leading-6 text-slate-500">
                  AI Brand Growth & Marketing Automation Platform
                </p>

                <p className="mt-1 text-[11px] font-bold text-[#3956BC]">
                  An Oktacon Softwares Product
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </main>
  );
}
