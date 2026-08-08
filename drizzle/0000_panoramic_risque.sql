CREATE TABLE `photo_diary_entries` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text DEFAULT 'Untitled moment' NOT NULL,
	`illustration_key` text NOT NULL,
	`photo_key` text NOT NULL,
	`position` integer NOT NULL,
	`created_at` text NOT NULL
);
