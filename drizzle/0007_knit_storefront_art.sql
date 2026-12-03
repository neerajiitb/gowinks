UPDATE config
SET data = json_set(data, '$.experienceCover', '/images/knit-couple-date.webp')
WHERE id = 'store' AND json_extract(data, '$.experienceCover') = '/images/ncr/cover.webp';
--> statement-breakpoint
UPDATE config
SET data = json_set(data, '$.gardenImage', '/images/knit-couple-gift.webp')
WHERE id = 'store' AND json_extract(data, '$.gardenImage') = '/images/rosewater-garden.webp';
