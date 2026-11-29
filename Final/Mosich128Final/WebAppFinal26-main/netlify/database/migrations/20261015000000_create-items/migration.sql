-- This creates the "items" table in the database.
-- Each item gets an id number (made automatically) and a title.

CREATE TABLE items (
  id    SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  song TEXT NOT NULL,
  genre TEXT NOT NULL,
  format TEXT NOT NULL
);
