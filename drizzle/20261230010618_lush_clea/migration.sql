CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 100 MAXVALUE 2147483647 START WITH 100 CACHE 1),
	"name" varchar NOT NULL,
	"age" integer NOT NULL,
	"email" varchar NOT NULL UNIQUE,
	"phone" integer UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
