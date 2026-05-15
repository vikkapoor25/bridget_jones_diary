DROP TABLE IF EXISTS entries;

CREATE TABLE entries (
    entry_id INT GENERATED ALWAYS AS IDENTITY,
    entry_date DATE NOT NULL,
    title VARCHAR(30) NOT NULL,
    content VARCHAR(500) NOT NULL,
    PRIMARY KEY (entry_id)
);

INSERT INTO entries (entry_date, title, content)
VALUES
  ('2004-05-12', 'I Met Pitbull', 'Went to one of Pitbulls concerts, heard I know you want me! Best day of my life :)'),
  ('2012-07-17', 'Bungee Jumped of Niagra', 'I jumped off of Niagra Falls today. Somehow survived :)'),
  ('2013-01-02', 'I got run over by a bus', 'On my way to work i literally got run over by a bus it was so embarrassing lol im fine though'),
  ('2020-12-25', 'Brought a Lightsaber', 'I brought a lightsaber off the black market today. It worked. Goodbye finger:('),
  ('2026-05-14', 'I got wingstop', 'Ate spicy korean with buldak ramen, best day - tummy hurts')
