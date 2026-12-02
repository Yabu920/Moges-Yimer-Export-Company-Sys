ALTER TABLE `catalog` ADD `origin_en` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `origin_am` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `processing` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `grade` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `catalog` ADD `harvest` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `company` text;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `destination` text;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `quantity` text;