UPDATE photo_diary_entries
SET position = CASE position
  WHEN 1 THEN 15
  WHEN 15 THEN 1
  ELSE position
END
WHERE position IN (1, 15);
