CREATE TABLE "alumni_batches" (
	"id" serial PRIMARY KEY NOT NULL,
	"batch_name" varchar(50) NOT NULL,
	"start_year" varchar(4) NOT NULL,
	"end_year" varchar(4) NOT NULL,
	"department" varchar(100),
	"total_students" varchar(10),
	"notes" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
