
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  CircleAlert,
  FileCheck2,
  Globe2,
  LockKeyhole,
  Mail,
  MessageSquareText,
  Scale,
  ShieldCheck,
  Sparkles,
  UserCheck,
  WalletCards,
} from "lucide-react";
import Link from "next/link";


function SectionHeader({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
        <Icon size={12} strokeWidth={2.5} />
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
        {title}
      </h2>

      {description ? (
        <p className="mt-2 text-[11px] sm:text-xs font-medium leading-relaxed text-slate-500">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function SectionCard({ id, icon, eyebrow, title, description, children }) {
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

      <div className="space-y-4 text-[11px] sm:text-xs font-medium leading-7 text-slate-600">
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

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-violet-600">
              <ShieldCheck size={12} />
              Legal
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
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-violet-200">
                    <FileCheck2 size={12} />
                    Legal Agreement
                  </div>

                  <h1 className="max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Terms & Conditions
                  </h1>

                  <p className="mt-3 max-w-3xl text-xs font-medium leading-6 text-slate-300 sm:text-sm">
                    These Terms govern your access to and use of BrandSync,
                    including our website, web application, software, products,
                    features, integrations, and related services.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      <Sparkles size={12} />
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

            {/* Intro */}
            <section className="rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                <ShieldCheck size={12} />
                Acceptance
              </div>

              <p className="text-[11px] font-medium leading-7 text-slate-600 sm:text-xs">
                Welcome to <strong className="font-extrabold text-slate-900">BrandSync</strong>,
                an AI-powered brand growth and marketing automation platform
                operated by <strong className="font-extrabold text-slate-900">Oktacon Softwares</strong>
                (“Oktacon”, “we”, “us”, or “our”).
              </p>

              <p className="mt-3 text-[11px] font-medium leading-7 text-slate-600 sm:text-xs">
                By accessing or using BrandSync, creating an account,
                subscribing to a plan, or using any of our Services, you agree
                to these Terms. If you do not agree with these Terms, please do
                not use BrandSync.
              </p>
            </section>

            <SectionCard
              id="about"
              icon={BriefcaseBusiness}
              eyebrow="01 · Platform"
              title="About BrandSync"
              description="BrandSync provides software tools designed to help businesses manage customer engagement and marketing activities."
            >
              <p>
                Depending on your plan, BrandSync may provide features
                including:
              </p>

              <BulletList
                items={[
                  "AI-powered Google review management",
                  "QR and NFC review gateways",
                  "AI-assisted review writing and response generation",
                  "Reputation monitoring and analytics",
                  "Digital business cards and mini-websites",
                  "WhatsApp customer management and messaging workflows",
                  "Customer relationship management features",
                  "Appointment and customer engagement automation",
                  "AI-generated marketing ideas and campaign suggestions",
                  "AI-generated promotional content, captions, and creative assets",
                  "Business and marketing analytics",
                ]}
              />

              <p>
                Features may vary by subscription plan, availability, technical
                limitations, or third-party integrations.
              </p>
            </SectionCard>

            <SectionCard
              id="eligibility"
              icon={UserCheck}
              eyebrow="02 · Access"
              title="Eligibility"
            >
              <p>
                You must have the legal capacity to enter into a binding
                agreement under applicable law to use BrandSync.
              </p>

              <p>
                If you use BrandSync on behalf of a company, organization, or
                other business entity, you represent that you have authority to
                accept these Terms on its behalf.
              </p>

              <p>
                You are responsible for ensuring that your use of BrandSync
                complies with all laws and regulations applicable to you and
                your business.
              </p>
            </SectionCard>

            <SectionCard
              id="account"
              icon={LockKeyhole}
              eyebrow="03 · Security"
              title="Account Registration"
            >
              <p>
                Certain BrandSync features require you to create an account.
              </p>

              <p>
                You agree to provide accurate, current, and complete information
                when creating your account and to keep that information updated.
              </p>

              <p>
                You are responsible for maintaining the confidentiality of your
                login credentials and for all activities performed through your
                account.
              </p>

              <p>
                You must notify us promptly if you believe your account has been
                accessed without authorization.
              </p>

              <p>
                We may suspend or restrict an account where we reasonably
                believe there has been unauthorized access, fraud, misuse,
                violation of these Terms, or a security risk.
              </p>
            </SectionCard>

            <SectionCard
              id="acceptable-use"
              icon={ShieldCheck}
              eyebrow="04 · Responsible Use"
              title="Acceptable Use"
            >
              <p>
                You agree to use BrandSync only for lawful and legitimate
                business purposes.
              </p>

              <p>You must not use BrandSync to:</p>

              <BulletList
                items={[
                  "Violate applicable laws or regulations.",
                  "Commit fraud, deception, impersonation, or other unlawful activity.",
                  "Send spam, unwanted communications, or deceptive marketing messages.",
                  "Harass, threaten, abuse, or defame individuals or organizations.",
                  "Upload or distribute malware, malicious code, or harmful content.",
                  "Attempt to gain unauthorized access to BrandSync or another user's account.",
                  "Interfere with the operation, security, or availability of the Services.",
                  "Circumvent usage restrictions, security controls, or subscription limitations.",
                  "Infringe intellectual property, privacy, publicity, or other rights of third parties.",
                  "Use AI-generated content for unlawful, deceptive, or fraudulent purposes.",
                  "Misrepresent reviews, customer experiences, business information, or testimonials.",
                  "Use BrandSync to create or distribute content that violates the rules of third-party platforms.",
                ]}
              />

              <p>
                We may investigate suspected violations and may suspend,
                restrict, or terminate accounts involved in prohibited activity.
              </p>
            </SectionCard>

            <SectionCard
              id="reviews"
              icon={CheckCircle2}
              eyebrow="05 · Reputation"
              title="Google Reviews and Reputation Features"
            >
              <p>
                BrandSync may provide tools that assist businesses with
                requesting, collecting, monitoring, responding to, or analyzing
                customer reviews.
              </p>

              <p>
                BrandSync does not guarantee that any review will be published,
                removed, changed, ranked, highlighted, or otherwise treated in a
                particular manner by Google or another third-party platform.
              </p>

              <p>
                You are solely responsible for ensuring that your review-related
                activities comply with applicable laws and the policies of
                Google and any other relevant platform.
              </p>

              <p>
                BrandSync should not be used to create fake reviews, fabricate
                customer experiences, impersonate customers, manipulate
                ratings, or otherwise mislead consumers.
              </p>

              <p>
                Where BrandSync provides AI-generated review or response
                suggestions, these are suggestions only. You remain responsible
                for reviewing and approving content before publishing or
                sending it.
              </p>
            </SectionCard>

            <SectionCard
              id="whatsapp"
              icon={MessageSquareText}
              eyebrow="06 · Messaging"
              title="WhatsApp and Third-Party Messaging"
            >
              <p>
                BrandSync may provide tools or integrations for WhatsApp or
                other messaging platforms.
              </p>

              <p>
                Your use of such integrations is also subject to the terms,
                policies, rules, and requirements of the relevant third-party
                provider, including Meta/WhatsApp where applicable.
              </p>

              <p>
                You are responsible for obtaining appropriate consent before
                sending communications where required by applicable law or
                platform policy.
              </p>

              <p>
                BrandSync does not guarantee uninterrupted delivery, account
                approval, message delivery, or continued availability of any
                third-party messaging integration.
              </p>

              <p>
                Third-party platforms may change their APIs, policies, pricing,
                technical requirements, or access permissions at any time.
              </p>
            </SectionCard>

            <SectionCard
              id="ai"
              icon={Bot}
              eyebrow="07 · Artificial Intelligence"
              title="AI-Generated Content"
            >
              <p>
                BrandSync uses artificial intelligence to generate or assist
                with content, recommendations, replies, campaigns, captions,
                marketing ideas, and other outputs.
              </p>

              <p>
                AI-generated output may contain errors, omissions, outdated
                information, inappropriate suggestions, or unintended
                similarities.
              </p>

              <p>
                You are responsible for reviewing AI-generated output before
                publishing, sending, or relying upon it.
              </p>

              <p>
                You should not rely exclusively on AI-generated content for
                legal, financial, medical, regulatory, or other high-risk
                decisions.
              </p>

              <p>
                BrandSync does not guarantee that AI-generated content will be
                accurate, unique, error-free, legally compliant, or suitable for
                a particular purpose.
              </p>
            </SectionCard>

            <SectionCard
              id="data"
              icon={LockKeyhole}
              eyebrow="08 · Data"
              title="Customer Data and User Content"
            >
              <p>
                You may upload, submit, transmit, or otherwise provide
                information and content through BrandSync (“User Content”).
              </p>

              <p>
                You retain ownership of your User Content, subject to the rights
                necessary for us to operate the Services.
              </p>

              <p>
                You grant Oktacon Softwares a limited, non-exclusive, worldwide,
                royalty-free license to host, process, transmit, reproduce,
                display, and otherwise use your User Content as reasonably
                necessary to provide, maintain, secure, improve, and support the
                Services.
              </p>

              <p>
                You represent that you have the necessary rights, permissions,
                and lawful basis to provide and process the data you submit to
                BrandSync.
              </p>

              <p>
                You are responsible for ensuring that customer information and
                personal data collected through BrandSync is handled in
                accordance with applicable privacy and data-protection laws.
              </p>

              <p>
                You must not upload data that you are not legally authorized to
                collect or process.
              </p>
            </SectionCard>

            <SectionCard
              id="privacy"
              icon={ShieldCheck}
              eyebrow="09 · Privacy"
              title="Privacy"
            >
              <p>
                Your use of BrandSync is also subject to our Privacy Policy,
                which explains how we collect, use, store, and process
                information.
              </p>

              <p>
                The Privacy Policy forms part of these Terms.
              </p>

              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3956BC] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-[#304ba5] active:scale-[0.98]"
              >
                View Privacy Policy
                <ArrowUpRight size={14} />
              </Link>
            </SectionCard>

            <SectionCard
              id="billing"
              icon={WalletCards}
              eyebrow="10 · Billing"
              title="Subscription Plans and Fees"
            >
              <p>Certain BrandSync features may require a paid subscription.</p>

              <p>
                Subscription prices, billing intervals, included features,
                usage limits, and other commercial terms will be displayed at
                the time of purchase or within your account.
              </p>

              <p>Unless otherwise stated:</p>

              <BulletList
                items={[
                  "Fees are payable in advance.",
                  "Subscription fees are non-refundable except where required by applicable law or expressly stated otherwise.",
                  "Taxes, government charges, payment processing charges, or similar amounts may apply.",
                  "You are responsible for providing accurate billing information.",
                  "We may change pricing or subscription features by providing reasonable notice where required.",
                ]}
              />

              <p>
                Failure to complete payment may result in suspension or
                termination of access to paid features.
              </p>
            </SectionCard>

            <SectionCard
              id="renewal"
              icon={WalletCards}
              eyebrow="11 · Renewal"
              title="Automatic Renewal"
            >
              <p>
                Where a subscription is configured for recurring billing, it
                may automatically renew for the selected billing period unless
                you cancel before the applicable renewal date.
              </p>

              <p>
                You are responsible for reviewing your subscription and
                cancellation settings.
              </p>

              <p>
                Any cancellation will generally take effect at the end of the
                current paid billing period unless otherwise stated.
              </p>
            </SectionCard>

            <SectionCard
              id="refunds"
              icon={CircleAlert}
              eyebrow="12 · Cancellation"
              title="Refunds and Cancellations"
            >
              <p>
                Cancellation and refund eligibility depends on the applicable
                subscription, purchase terms, and law.
              </p>

              <p>
                Unless a different refund policy is expressly provided at the
                time of purchase, subscription fees already paid are generally
                non-refundable.
              </p>

              <p>
                We may consider refunds in exceptional circumstances at our
                discretion, subject to applicable law.
              </p>
            </SectionCard>

            <SectionCard
              id="intellectual-property"
              icon={FileCheck2}
              eyebrow="13 · Ownership"
              title="Intellectual Property"
            >
              <p>
                BrandSync, including its software, source code, user interface,
                design, branding, logos, trademarks, documentation, graphics,
                and underlying technology, is owned by or licensed to Oktacon
                Softwares and is protected by applicable intellectual-property
                laws.
              </p>

              <p>
                Except as expressly permitted under these Terms, you may not:
              </p>

              <BulletList
                items={[
                  "Copy, reproduce, modify, or distribute BrandSync.",
                  "Reverse engineer, decompile, or attempt to extract source code.",
                  "Create derivative works based on BrandSync.",
                  "Resell, sublicense, lease, or commercially exploit the Services outside authorized use.",
                  "Remove proprietary notices or branding.",
                  "Use BrandSync trademarks without prior written permission.",
                ]}
              />

              <p>
                Nothing in these Terms transfers ownership of BrandSync
                intellectual property to you.
              </p>
            </SectionCard>

            <SectionCard
              id="third-party"
              icon={Globe2}
              eyebrow="14 · Integrations"
              title="Third-Party Services and Integrations"
            >
              <p>
                BrandSync may integrate with or link to third-party services,
                including Google, WhatsApp/Meta, payment providers, calendar
                providers, mapping services, analytics providers, cloud
                platforms, and other external services.
              </p>

              <p>
                Third-party services are controlled by their respective
                providers.
              </p>

              <p>
                Oktacon Softwares is not responsible for the availability,
                security, functionality, policies, content, or actions of
                third-party services.
              </p>

              <p>
                Your use of third-party services may be subject to additional
                terms between you and the relevant provider.
              </p>
            </SectionCard>

            <SectionCard
              id="availability"
              icon={CircleAlert}
              eyebrow="15 · Reliability"
              title="Service Availability"
            >
              <p>
                We aim to maintain reliable and secure Services, but we do not
                guarantee that BrandSync will always be available, uninterrupted,
                error-free, or compatible with every device or environment.
              </p>

              <p>Services may occasionally be unavailable due to:</p>

              <BulletList
                items={[
                  "Maintenance or upgrades.",
                  "Infrastructure failures.",
                  "Network or connectivity problems.",
                  "Security incidents.",
                  "Third-party service interruptions.",
                  "Changes to third-party APIs.",
                  "Events beyond our reasonable control.",
                ]}
              />

              <p>
                We may modify, suspend, or discontinue features or portions of
                the Services where reasonably necessary.
              </p>
            </SectionCard>

            <SectionCard
              id="beta"
              icon={Sparkles}
              eyebrow="16 · Preview"
              title="Beta and Experimental Features"
            >
              <p>
                BrandSync may occasionally offer beta, experimental, preview,
                or early-access functionality.
              </p>

              <p>
                Such features may contain errors or limitations and may be
                changed or discontinued without notice where legally permitted.
              </p>

              <p>
                We do not guarantee that beta features will become permanent
                features or receive the same level of support as generally
                available functionality.
              </p>
            </SectionCard>

            <SectionCard
              id="results"
              icon={ArrowUpRight}
              eyebrow="17 · Performance"
              title="Business Results"
            >
              <p>
                BrandSync provides software and automation tools. We do not
                guarantee specific business results.
              </p>

              <p>
                Your results may depend on factors including your business and
                industry, offers and pricing, customer experience, implementation
                and use of BrandSync, market conditions, customer behavior,
                search-engine algorithms, third-party platform policies, and
                advertising or marketing performance.
              </p>

              <p>
                Statements regarding possible growth, engagement, reputation
                improvement, lead generation, or marketing performance are not
                guarantees of a particular result.
              </p>
            </SectionCard>

            <SectionCard
              id="warranties"
              icon={Scale}
              eyebrow="18 · Legal"
              title="Disclaimer of Warranties"
            >
              <p>
                To the maximum extent permitted by applicable law, BrandSync is
                provided on an “as is” and “as available” basis.
              </p>

              <p>
                To the extent permitted by law, Oktacon Softwares disclaims
                warranties, express or implied, including warranties of:
              </p>

              <BulletList
                items={[
                  "Merchantability.",
                  "Fitness for a particular purpose.",
                  "Non-infringement.",
                  "Accuracy.",
                  "Availability.",
                  "Reliability.",
                  "Security.",
                  "Uninterrupted operation.",
                ]}
              />

              <p>
                We do not guarantee that the Services will meet all of your
                requirements or operate without errors or interruptions.
              </p>

              <p>
                Nothing in these Terms excludes a warranty or legal right that
                cannot lawfully be excluded.
              </p>
            </SectionCard>

            <SectionCard
              id="liability"
              icon={Scale}
              eyebrow="19 · Legal"
              title="Limitation of Liability"
            >
              <p>
                To the maximum extent permitted by applicable law, Oktacon
                Softwares and its directors, officers, employees, contractors,
                affiliates, and service providers will not be liable for
                indirect, incidental, special, consequential, exemplary, or
                punitive damages, or for loss of profits, revenue, goodwill,
                business opportunities, data, or anticipated savings arising
                from or related to your use of BrandSync.
              </p>

              <p>
                Where liability cannot be excluded, our aggregate liability
                arising out of or relating to the Services will, to the maximum
                extent permitted by law, be limited to the amount you paid to
                BrandSync for the Services during the 12 months immediately
                preceding the event giving rise to the claim.
              </p>

              <p>
                This limitation does not apply to liability that cannot legally
                be limited or excluded.
              </p>
            </SectionCard>

            <SectionCard
              id="indemnification"
              icon={ShieldCheck}
              eyebrow="20 · Protection"
              title="Indemnification"
            >
              <p>
                To the extent permitted by applicable law, you agree to defend,
                indemnify, and hold harmless Oktacon Softwares and its
                directors, officers, employees, contractors, affiliates, and
                service providers from claims, liabilities, damages, losses,
                costs, and expenses arising from:
              </p>

              <BulletList
                items={[
                  "Your violation of these Terms.",
                  "Your unlawful or unauthorized use of BrandSync.",
                  "Your User Content.",
                  "Your violation of third-party rights.",
                  "Your violation of applicable law or third-party platform policies.",
                ]}
              />
            </SectionCard>

            <SectionCard
              id="termination"
              icon={CircleAlert}
              eyebrow="21 · Account"
              title="Account Suspension and Termination"
            >
              <p>You may stop using BrandSync at any time.</p>

              <p>
                We may suspend or terminate access where reasonably necessary,
                including if:
              </p>

              <BulletList
                items={[
                  "You materially breach these Terms.",
                  "Payment obligations are not met.",
                  "Your use creates a security or legal risk.",
                  "You engage in fraud or abuse.",
                  "You misuse third-party integrations.",
                  "Required by law.",
                  "Continuing to provide the Services becomes commercially or technically impractical.",
                ]}
              />

              <p>
                Upon termination, your right to access the Services will cease,
                subject to any provisions that should reasonably survive
                termination.
              </p>
            </SectionCard>

            <SectionCard
              id="data-after"
              icon={LockKeyhole}
              eyebrow="22 · Data Retention"
              title="Data After Termination"
            >
              <p>
                Following account cancellation or termination, we may retain
                information for legitimate business, legal, security,
                accounting, fraud-prevention, or compliance purposes.
              </p>

              <p>
                Where applicable, deletion and retention of personal data will
                be handled according to our Privacy Policy and applicable law.
              </p>

              <p>
                You are responsible for exporting any data you need before
                termination where export functionality is provided.
              </p>
            </SectionCard>

            <SectionCard
              id="modifications"
              icon={FileCheck2}
              eyebrow="23 · Updates"
              title="Modifications to These Terms"
            >
              <p>We may update these Terms from time to time.</p>

              <p>
                When material changes are made, we may provide notice through
                the website, application, email, or other reasonable means.
              </p>

              <p>
                Your continued use of BrandSync after the updated Terms become
                effective constitutes acceptance of the updated Terms, to the
                extent permitted by law.
              </p>
            </SectionCard>

            <SectionCard
              id="governing-law"
              icon={Scale}
              eyebrow="24 · Jurisdiction"
              title="Governing Law and Jurisdiction"
            >
              <p>
                These Terms will be governed by the laws of India, without
                regard to conflict-of-law principles.
              </p>

              <p>
                Subject to applicable law, disputes arising out of or relating
                to these Terms or the Services will be subject to the
                jurisdiction of the competent courts in Maharashtra, India.
              </p>

              <p>
                Nothing in this section prevents a party from seeking urgent
                interim or injunctive relief from a court of competent
                jurisdiction where legally available.
              </p>
            </SectionCard>

            <SectionCard
              id="force-majeure"
              icon={Globe2}
              eyebrow="25 · Events"
              title="Force Majeure"
            >
              <p>
                We will not be responsible for delays or failures caused by
                circumstances beyond our reasonable control, including natural
                disasters, war, terrorism, government actions, labor disputes,
                telecommunications failures, internet outages, cyber incidents,
                infrastructure failures, epidemics, pandemics, or third-party
                service disruptions.
              </p>
            </SectionCard>

            <SectionCard
              id="severability"
              icon={CheckCircle2}
              eyebrow="26 · Validity"
              title="Severability"
            >
              <p>
                If any provision of these Terms is determined to be invalid,
                illegal, or unenforceable, the remaining provisions will
                continue in effect to the fullest extent permitted by law.
              </p>
            </SectionCard>

            <SectionCard
              id="waiver"
              icon={CheckCircle2}
              eyebrow="27 · Enforcement"
              title="No Waiver"
            >
              <p>
                Our failure to enforce any provision of these Terms does not
                constitute a waiver of our right to enforce that provision later.
              </p>
            </SectionCard>

            <SectionCard
              id="entire-agreement"
              icon={FileCheck2}
              eyebrow="28 · Agreement"
              title="Entire Agreement"
            >
              <p>
                These Terms, together with the Privacy Policy and any applicable
                order forms, subscription terms, or additional agreements,
                constitute the agreement between you and Oktacon Softwares
                regarding your use of BrandSync.
              </p>
            </SectionCard>

            <section
              id="contact"
              className="scroll-mt-24 rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5"
            >
              <SectionHeader
                icon={Mail}
                eyebrow="29 · Support"
                title="Contact Us"
                description="For questions regarding these Terms, contact Oktacon Softwares."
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
                    Email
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
                    Website
                  </p>

                  <p className="mt-1 text-xs font-extrabold text-slate-900">
                    oktacon.com
                  </p>
                </a>
              </div>

              <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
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
