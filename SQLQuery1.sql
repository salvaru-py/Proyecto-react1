USE PeluqueriaDB;
GO

INSERT INTO Categorias (Nombre)
VALUES
    ('Cortes'),
    ('Tinturados'),
    ('Peinados'),
    ('Tratamientos');
GO

INSERT INTO Servicios
    (Nombre, Descripcion, Precio, Imagen, Duracion, CategoriaId)
VALUES
    (
        'Corte de Cabello',
        'Corte moderno y personalizado según tu estilo.',
        30.00,
        'cortedecabello.jpg',
        '30 min',
        1
    ),
    (
        'Tinturado',
        'Coloración profesional con productos de calidad.',
        80.00,
        'tinturadodecabello.jpg',
        '90 min',
        2
    ),
    (
        'Peinado',
        'Peinados para eventos y ocasiones especiales.',
        50.00,
        'peinado.jpg',
        '45 min',
        3
    ),
    (
        'Tratamiento Capilar',
        'Tratamiento nutritivo para fortalecer y dar brillo al cabello.',
        70.00,
        'tratamientocapilar.jpg',
        '60 min',
        4
    );
GO

SELECT * FROM Categorias;
SELECT * FROM Servicios;