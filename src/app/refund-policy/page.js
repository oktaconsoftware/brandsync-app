
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeIndianRupee,
  Ban,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  CreditCard,
  FileCheck2,
  Globe2,
  Info,
  Mail,
  RefreshCcw,
  ShieldCheck,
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

function Notice({ icon: Icon = Info, title, children }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
          <Icon size={15} />
        </div>

        <div>
          <p className="text-xs font-extrabold text-slate-900">{title}</p>
          <div className="mt-1 text-[11px] font-medium leading-6 text-slate-600 sm:text-xs">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RefundPolicyPage() {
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-600">
              <WalletCards size={12} />
              Billing Policy
            </span>

        
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-5 sm:py-6">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        

          {/* Main */}
          <div className="space-y-4 xl:col-span-9">
            {/* Hero */}
            <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-amber-200">
                    <WalletCards size={12} />
                    Subscription Policy
                  </div>

                  <h1 className="max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Refund & Cancellation Policy
                  </h1>

                  <p className="mt-3 max-w-3xl text-xs font-medium leading-6 text-slate-300 sm:text-sm">
                    This policy explains how BrandSync subscriptions, recurring
                    billing, cancellations, renewals, refunds, plan changes,
                    and subscription expiry work.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      <RefreshCcw size={12} />
                      Recurring Subscription
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                      <ShieldCheck size={12} />
                      BrandSync
                    </span>
                  </div>
                </div>

              
              </div>
            </section>

            {/* Important Notice */}
            <section className="rounded-3xl border border-amber-200/70 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <CircleAlert size={18} />
                </div>

                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Important Subscription Notice
                  </p>

                  <p className="mt-1 text-[11px] font-medium leading-6 text-slate-600 sm:text-xs">
                    BrandSync subscriptions are billed according to the plan
                    selected at the time of purchase or renewal. Unless a
                    specific exception is expressly stated at checkout or
                    required by applicable law, subscription fees are not
                    refundable and a paid subscription cannot be cancelled for
                    a refund in the middle of its active billing term.
                  </p>
                </div>
              </div>
            </section>

            <SectionCard
              id="overview"
              icon={FileCheck2}
              eyebrow="01 · Overview"
              title="Policy Overview"
            >
              <p>
                This Refund & Cancellation Policy applies to paid
                subscriptions purchased for BrandSync, an AI-powered brand
                growth and marketing automation platform operated by{" "}
                <strong className="font-extrabold text-slate-900">
                  Oktacon Softwares
                </strong>
                .
              </p>

              <p>
                By subscribing to BrandSync, you acknowledge and agree to the
                billing, renewal, cancellation, refund, and plan-change terms
                described on this page, together with the applicable Terms &
                Conditions.
              </p>
            </SectionCard>

            <SectionCard
              id="subscription"
              icon={WalletCards}
              eyebrow="02 · Plans"
              title="Subscription Plans"
            >
              <p>
                BrandSync may offer different subscription plans with different
                features, usage limits, billing periods, prices, and benefits.
              </p>

              <p>
                The specific plan, price, billing cycle, included features, and
                applicable limits will be displayed before you complete the
                purchase.
              </p>

              <BulletList
                items={[
                  "Your subscription begins when the payment is successfully processed and the plan is activated.",
                  "Your selected plan remains active for the applicable subscription period.",
                  "Access to features is determined by the plan currently associated with your account.",
                  "A subscription is subject to the product terms and usage limits communicated by BrandSync.",
                ]}
              />
            </SectionCard>

            <SectionCard
              id="billing"
              icon={CreditCard}
              eyebrow="03 · Payments"
              title="Billing and Auto-Debit"
              description="BrandSync may use recurring billing for subscription plans."
            >
              <p>
                When you subscribe to a recurring BrandSync plan, you authorize
                the applicable payment provider to charge the selected payment
                method automatically for future renewal periods, subject to
                your authorization, the selected billing cycle, and applicable
                payment-provider requirements.
              </p>

              <p>
                The recurring charge is normally processed on or around the
                renewal date for the next subscription period.
              </p>

              <p>
                By enabling recurring billing, you are responsible for
                maintaining a valid payment method and ensuring that sufficient
                funds or available credit are available for the renewal charge.
              </p>

              <Notice
                icon={CreditCard}
                title="Recurring payment authorization"
              >
                Recurring billing continues until the subscription is
                cancelled or otherwise discontinued in accordance with the
                applicable subscription terms.
              </Notice>
            </SectionCard>

            <SectionCard
              id="renewal"
              icon={RefreshCcw}
              eyebrow="04 · Renewal"
              title="Subscription Renewal"
            >
              <p>
                Unless otherwise stated, eligible subscriptions renew
                automatically at the end of the current billing period.
              </p>

              <p>
                The renewal charge will be based on the plan and pricing
                applicable to the next renewal period.
              </p>

              <p>
                A renewal creates a new subscription period. Once the new
                period begins, the subscription remains active for that period
                subject to these terms.
              </p>

              <p>
                You should review your subscription status and payment details
                before the renewal date if you do not wish to continue using
                BrandSync.
              </p>
            </SectionCard>

            <SectionCard
              id="mid-cycle"
              icon={Ban}
              eyebrow="05 · Cancellation"
              title="Mid-Term Cancellation"
              description="BrandSync subscriptions are sold for the selected billing period."
            >
              <p>
                Once a subscription period has started, the subscription cannot
                ordinarily be cancelled in the middle of that active period for
                the purpose of obtaining a refund for the unused portion.
              </p>

              <p>
                You may choose not to continue for the next billing period by
                cancelling future renewal where that option is made available
                through your account or by contacting BrandSync support.
              </p>

              <p>
                Cancelling future renewal does not normally end the current
                paid subscription immediately. Your access may continue until
                the end of the already-paid subscription period, subject to the
                applicable plan terms.
              </p>

              <Notice icon={Ban} title="No mid-term refund">
                You should assume that payments already made for an active
                subscription term are non-refundable unless a refund is
                expressly approved by BrandSync or required by applicable law.
              </Notice>
            </SectionCard>

            <SectionCard
              id="refunds"
              icon={BadgeIndianRupee}
              eyebrow="06 · Refunds"
              title="Refund Policy"
            >
              <p>
                BrandSync subscription fees are generally non-refundable after
                a payment has been successfully processed.
              </p>

              <p>
                We generally do not provide refunds for:
              </p>

              <BulletList
                items={[
                  "Unused subscription time during an active billing period.",
                  "Partial use of a subscription period.",
                  "Failure to use BrandSync during an active subscription.",
                  "Change of business circumstances after purchase.",
                  "Failure to cancel future renewal before the renewal date.",
                  "Downgrading or changing plans after a billing period has already started, unless specifically stated otherwise.",
                ]}
              />

              <p>
                Nothing in this policy excludes any refund, remedy, or consumer
                right that cannot legally be excluded under applicable law.
              </p>

              <p>
                Where an exceptional refund is approved, the refund method and
                processing time may depend on the original payment method and
                payment provider.
              </p>
            </SectionCard>

            <SectionCard
              id="price-changes"
              icon={ArrowUpRight}
              eyebrow="07 · Pricing"
              title="Plan and Price Changes"
            >
              <p>
                BrandSync may change subscription plans, features, pricing,
                usage limits, discounts, promotional offers, or other
                commercial terms from time to time.
              </p>

              <p>
                A promotional price or discount available during one billing
                period does not necessarily guarantee the same price or discount
                for future billing periods.
              </p>

              <p>
                Where the price for your existing subscription is scheduled to
                change for a future renewal period, we may provide reasonable
                notice where required by applicable law or payment-provider
                requirements.
              </p>

              <p>
                Unless otherwise expressly stated, a price change will apply to
                the applicable future renewal period and will not retroactively
                change a subscription period that has already been paid for.
              </p>

              <Notice icon={Info} title="Discounts are promotional">
                Discounts, introductory pricing, coupons, or promotional offers
                may be limited by time, eligibility, plan, usage, or renewal
                period and may not continue automatically after the promotional
                period ends.
              </Notice>
            </SectionCard>

            <SectionCard
              id="failed-payment"
              icon={CircleAlert}
              eyebrow="08 · Payment Failure"
              title="Failed Payments"
            >
              <p>
                If a recurring payment fails, BrandSync or its payment provider
                may attempt to process the payment again according to the
                applicable billing and payment-provider process.
              </p>

              <p>
                If payment remains unsuccessful, BrandSync may restrict, pause,
                downgrade, or suspend access to paid features until the
                applicable payment obligation is resolved.
              </p>

              <p>
                You are responsible for maintaining accurate payment details
                and resolving failed-payment issues promptly.
              </p>

              <p>
                Continued access after a failed payment is not guaranteed and
                does not waive the outstanding payment obligation where
                applicable.
              </p>
            </SectionCard>

            <SectionCard
              id="expiry"
              icon={CalendarClock}
              eyebrow="09 · Expiry"
              title="Plan Expiry"
            >
              <p>
                If a subscription reaches the end of its paid period and is not
                renewed, your paid BrandSync plan will expire.
              </p>

              <p>
                After expiry, access to paid features may be disabled,
                restricted, or moved to a free or limited state if BrandSync
                provides such an option.
              </p>

              <p>
                Continued access to BrandSync after expiry is not guaranteed.
                Any reactivation or renewal will be subject to the plans,
                pricing, availability, and terms applicable at the time of
                renewal.
              </p>

              <Notice icon={CalendarClock} title="Renewal is the customer's responsibility">
                The business owner or account holder is responsible for
                renewing the BrandSync plan if they want to continue using paid
                BrandSync features after the current subscription period ends.
              </Notice>
            </SectionCard>

            <SectionCard
              id="responsibility"
              icon={ShieldCheck}
              eyebrow="10 · Customer Responsibility"
              title="Customer Responsibility"
            >
              <p>
                The business owner, account administrator, or authorized
                subscriber is responsible for monitoring the subscription and
                ensuring that:
              </p>

              <BulletList
                items={[
                  "The selected plan meets the business's requirements.",
                  "Billing and contact information remains accurate.",
                  "The payment method remains valid.",
                  "The account holder understands the subscription duration and renewal schedule.",
                  "Future renewal is cancelled when continued service is no longer required.",
                  "The subscription is renewed when continued paid access is required.",
                ]}
              />

              <p>
                BrandSync may provide billing reminders or account notices where
                supported, but customers should not rely solely on reminders to
                manage their subscription.
              </p>
            </SectionCard>

            <SectionCard
              id="third-party"
              icon={Globe2}
              eyebrow="11 · Payment Providers"
              title="Third-Party Payment Providers"
            >
              <p>
                BrandSync may use third-party payment processors to process
                subscription payments and recurring charges.
              </p>

              <p>
                Payment processing may be subject to the terms, privacy policy,
                security procedures, and operational rules of the applicable
                payment provider.
              </p>

              <p>
                BrandSync is not responsible for delays caused solely by the
                payment provider, banking institution, card issuer, or
                payment-network system, provided we have otherwise acted
                reasonably.
              </p>
            </SectionCard>

            <SectionCard
              id="contact"
              icon={Mail}
              eyebrow="12 · Support"
              title="Contact Us"
              description="For billing questions, cancellation requests, or refund-related concerns, contact Oktacon Softwares."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:contact@oktacon.com"
                  className="group rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-all hover:border-slate-200 hover:bg-white active:scale-[0.98]"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#3956BC] shadow-sm">
                    <Mail size={15} />
                  </div>

                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    Billing Email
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

              <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">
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
            </SectionCard>

        
          </div>
        </div>
      </div>
    </main>
  );
}
