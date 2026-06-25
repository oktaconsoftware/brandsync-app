CREATE TABLE "review_signals" (
	"id" serial PRIMARY KEY NOT NULL,
	"business_id" integer,
	"customer_name" text,
	"action_type" text,
	"star_rating" integer,
	"selected_chips" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "review_signals" ADD CONSTRAINT "review_signals_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE no action ON UPDATE no action;