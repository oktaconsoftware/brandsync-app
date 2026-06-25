ALTER TABLE "businesses" ALTER COLUMN "whatsapp_number" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ALTER COLUMN "category" SET DEFAULT 'Restaurant';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "legal_name" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "manager_name" varchar(255);--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "instagram_url" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "facebook_url" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "website_url" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "is_verified" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "google_place_id" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "is_new_business" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "shipping_address" text NOT NULL;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "stand_tagline" varchar(100) DEFAULT 'Tap to Rate our Service';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "brand_color" varchar(10) DEFAULT '#3956BC';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "logo_url" text;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "open_time" varchar(10) DEFAULT '10:00';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "close_time" varchar(10) DEFAULT '21:00';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "ai_language" varchar(50) DEFAULT 'English';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "revisit_days" integer DEFAULT 30;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "use_personalization" boolean DEFAULT true;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "owner_private_whatsapp" varchar(20);--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "full_autopilot" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "location_two_name" varchar(255);--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "location_two_url" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "onboarded" boolean DEFAULT false;