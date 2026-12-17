CREATE TABLE records (id TEXT PRIMARY KEY, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE version (singleton INTEGER PRIMARY KEY CHECK(singleton=1), rev INTEGER NOT NULL);
