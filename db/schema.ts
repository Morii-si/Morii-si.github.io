import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const photoDiaryEntries = sqliteTable("photo_diary_entries", {
  id: text("id").primaryKey(),
  title: text("title").notNull().default("Untitled moment"),
  illustrationKey: text("illustration_key").notNull(),
  photoKey: text("photo_key").notNull(),
  position: integer("position").notNull(),
  createdAt: text("created_at").notNull(),
});
