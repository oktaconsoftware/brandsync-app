ALTER TABLE "businesses" ADD COLUMN "shipping_pincode" varchar(10);--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "cooldown_period" integer DEFAULT 30;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "enable_smart_reminders" boolean DEFAULT true;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "enable_festival_greetings" boolean DEFAULT true;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "enable_dry_spell_protection" boolean DEFAULT true;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "is_printing" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "is_encoded" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "is_onboarded" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "shipping_status" text DEFAULT 'in-production';