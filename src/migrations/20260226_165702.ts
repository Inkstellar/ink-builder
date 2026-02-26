import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_categories_category_type" AS ENUM('comics', 'manga', 'graphic_novel', 'indian_comics', 'indie', 'collectibles', 'general');
  CREATE TYPE "public"."enum_products_comic_details_genre" AS ENUM('superhero', 'manga', 'graphic_novel', 'indie', 'horror', 'sci_fi', 'fantasy', 'romance', 'mystery', 'thriller', 'comedy', 'drama', 'action', 'adventure', 'biography', 'history', 'art_book', 'manhwa', 'manhua');
  CREATE TYPE "public"."enum_products_comic_details_publisher" AS ENUM('marvel', 'dc', 'image', 'dark_horse', 'idw', 'viz_media', 'prhi', 'dc_black_label', 'marvel_black_label', 'shueisha', 'kodansha', 'yen_press', 'vertical', 'seven_seas', 'j_novel_club', 'fantagraphics', 'drawn_quarterly', 'humanoids', 'papercutz', 'archie', 'titan', 'boom_studios', 'ava', 'amulet', 'first_second', 'harpercollins_india', 'campfire', 'graphic_india', 'paataka', 'other');
  CREATE TYPE "public"."enum_products_comic_details_language" AS ENUM('english', 'hindi', 'tamil', 'telugu', 'malayalam', 'kannada', 'japanese', 'korean', 'chinese', 'french', 'spanish', 'german');
  CREATE TYPE "public"."enum_products_comic_details_format" AS ENUM('single_issue', 'trade_paperback', 'hardcover', 'digital', 'tankobon', 'manga_volume', 'omnibus', 'graphic_novel');
  CREATE TYPE "public"."enum_products_comic_details_age_rating" AS ENUM('all_ages', 'teen', 'teen_plus', 'mature', 'adult');
  CREATE TYPE "public"."enum__products_v_version_comic_details_genre" AS ENUM('superhero', 'manga', 'graphic_novel', 'indie', 'horror', 'sci_fi', 'fantasy', 'romance', 'mystery', 'thriller', 'comedy', 'drama', 'action', 'adventure', 'biography', 'history', 'art_book', 'manhwa', 'manhua');
  CREATE TYPE "public"."enum__products_v_version_comic_details_publisher" AS ENUM('marvel', 'dc', 'image', 'dark_horse', 'idw', 'viz_media', 'prhi', 'dc_black_label', 'marvel_black_label', 'shueisha', 'kodansha', 'yen_press', 'vertical', 'seven_seas', 'j_novel_club', 'fantagraphics', 'drawn_quarterly', 'humanoids', 'papercutz', 'archie', 'titan', 'boom_studios', 'ava', 'amulet', 'first_second', 'harpercollins_india', 'campfire', 'graphic_india', 'paataka', 'other');
  CREATE TYPE "public"."enum__products_v_version_comic_details_language" AS ENUM('english', 'hindi', 'tamil', 'telugu', 'malayalam', 'kannada', 'japanese', 'korean', 'chinese', 'french', 'spanish', 'german');
  CREATE TYPE "public"."enum__products_v_version_comic_details_format" AS ENUM('single_issue', 'trade_paperback', 'hardcover', 'digital', 'tankobon', 'manga_volume', 'omnibus', 'graphic_novel');
  CREATE TYPE "public"."enum__products_v_version_comic_details_age_rating" AS ENUM('all_ages', 'teen', 'teen_plus', 'mature', 'adult');
  CREATE TABLE "products_comic_details_genre" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_products_comic_details_genre",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_products_v_version_comic_details_genre" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__products_v_version_comic_details_genre",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "categories" ADD COLUMN "description" varchar;
  ALTER TABLE "categories" ADD COLUMN "image_id" integer;
  ALTER TABLE "categories" ADD COLUMN "category_type" "enum_categories_category_type";
  ALTER TABLE "categories" ADD COLUMN "is_featured" boolean;
  ALTER TABLE "categories" ADD COLUMN "display_order" numeric;
  ALTER TABLE "products" ADD COLUMN "comic_details_publisher" "enum_products_comic_details_publisher";
  ALTER TABLE "products" ADD COLUMN "comic_details_author" varchar;
  ALTER TABLE "products" ADD COLUMN "comic_details_artist" varchar;
  ALTER TABLE "products" ADD COLUMN "comic_details_series" varchar;
  ALTER TABLE "products" ADD COLUMN "comic_details_volume" numeric;
  ALTER TABLE "products" ADD COLUMN "comic_details_language" "enum_products_comic_details_language";
  ALTER TABLE "products" ADD COLUMN "comic_details_format" "enum_products_comic_details_format";
  ALTER TABLE "products" ADD COLUMN "comic_details_age_rating" "enum_products_comic_details_age_rating";
  ALTER TABLE "products" ADD COLUMN "comic_details_isbn" varchar;
  ALTER TABLE "products" ADD COLUMN "comic_details_page_count" numeric;
  ALTER TABLE "products" ADD COLUMN "comic_details_publication_date" timestamp(3) with time zone;
  ALTER TABLE "products" ADD COLUMN "comic_details_is_manga" boolean;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_publisher" "enum__products_v_version_comic_details_publisher";
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_author" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_artist" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_series" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_volume" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_language" "enum__products_v_version_comic_details_language";
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_format" "enum__products_v_version_comic_details_format";
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_age_rating" "enum__products_v_version_comic_details_age_rating";
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_isbn" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_page_count" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_publication_date" timestamp(3) with time zone;
  ALTER TABLE "_products_v" ADD COLUMN "version_comic_details_is_manga" boolean;
  ALTER TABLE "products_comic_details_genre" ADD CONSTRAINT "products_comic_details_genre_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_comic_details_genre" ADD CONSTRAINT "_products_v_version_comic_details_genre_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_comic_details_genre_order_idx" ON "products_comic_details_genre" USING btree ("order");
  CREATE INDEX "products_comic_details_genre_parent_idx" ON "products_comic_details_genre" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_comic_details_genre_order_idx" ON "_products_v_version_comic_details_genre" USING btree ("order");
  CREATE INDEX "_products_v_version_comic_details_genre_parent_idx" ON "_products_v_version_comic_details_genre" USING btree ("parent_id");
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_comic_details_genre" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_comic_details_genre" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_comic_details_genre" CASCADE;
  DROP TABLE "_products_v_version_comic_details_genre" CASCADE;
  ALTER TABLE "categories" DROP CONSTRAINT "categories_image_id_media_id_fk";
  
  DROP INDEX "categories_image_idx";
  ALTER TABLE "categories" DROP COLUMN "description";
  ALTER TABLE "categories" DROP COLUMN "image_id";
  ALTER TABLE "categories" DROP COLUMN "category_type";
  ALTER TABLE "categories" DROP COLUMN "is_featured";
  ALTER TABLE "categories" DROP COLUMN "display_order";
  ALTER TABLE "products" DROP COLUMN "comic_details_publisher";
  ALTER TABLE "products" DROP COLUMN "comic_details_author";
  ALTER TABLE "products" DROP COLUMN "comic_details_artist";
  ALTER TABLE "products" DROP COLUMN "comic_details_series";
  ALTER TABLE "products" DROP COLUMN "comic_details_volume";
  ALTER TABLE "products" DROP COLUMN "comic_details_language";
  ALTER TABLE "products" DROP COLUMN "comic_details_format";
  ALTER TABLE "products" DROP COLUMN "comic_details_age_rating";
  ALTER TABLE "products" DROP COLUMN "comic_details_isbn";
  ALTER TABLE "products" DROP COLUMN "comic_details_page_count";
  ALTER TABLE "products" DROP COLUMN "comic_details_publication_date";
  ALTER TABLE "products" DROP COLUMN "comic_details_is_manga";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_publisher";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_author";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_artist";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_series";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_volume";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_language";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_format";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_age_rating";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_isbn";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_page_count";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_publication_date";
  ALTER TABLE "_products_v" DROP COLUMN "version_comic_details_is_manga";
  DROP TYPE "public"."enum_categories_category_type";
  DROP TYPE "public"."enum_products_comic_details_genre";
  DROP TYPE "public"."enum_products_comic_details_publisher";
  DROP TYPE "public"."enum_products_comic_details_language";
  DROP TYPE "public"."enum_products_comic_details_format";
  DROP TYPE "public"."enum_products_comic_details_age_rating";
  DROP TYPE "public"."enum__products_v_version_comic_details_genre";
  DROP TYPE "public"."enum__products_v_version_comic_details_publisher";
  DROP TYPE "public"."enum__products_v_version_comic_details_language";
  DROP TYPE "public"."enum__products_v_version_comic_details_format";
  DROP TYPE "public"."enum__products_v_version_comic_details_age_rating";`)
}
