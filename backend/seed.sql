INSERT INTO "CategorieBesoin" (nom, description) VALUES
('Santé', 'Questions médicales et accès aux soins'),
('Psychologique', 'Soutien psychologique et émotionnel'),
('Juridique', 'Droits, plaintes, procédures légales'),
('Sécurité immédiate', 'Situations de danger urgent');

INSERT INTO "SpecialiteProfessionnelle" (nom) VALUES
('Médecin'),
('Psychologue'),
('Police'),
('Avocat'),
('Structure d''accompagnement');

INSERT INTO "NumeroUrgence" (nom, numero, zone, description) VALUES
('Police secours', '117', 'National', 'Urgence sécurité immédiate'),
('Gendarmerie', '119', 'National', 'Zones rurales et périurbaines'),
('SAMU', '124', 'National', 'Urgence médicale');