ALTER TABLE `catalog` ADD `slug` text DEFAULT 'ethiopian-green-coffee' NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `published` integer DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `details_en` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `details_am` text DEFAULT '' NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_slug_unique` ON `catalog` (`slug`);--> statement-breakpoint
ALTER TABLE `inquiries` ADD `product_slug` text;