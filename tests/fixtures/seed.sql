INSERT INTO "verification" ("id", "identifier", "value", "expiresAt", "createdAt", "updatedAt")
VALUES ('foundation-fixture', 'foundation-fixture', 'synthetic', '2000-01-01', '2000-01-01', '2000-01-01')
ON CONFLICT ("id") DO NOTHING;
