CREATE DATABASE db_veterinaria;

USE db_veterinaria;

CREATE TABLE tb_usuario(
	id_usuario INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    nome VARCHAR (255),
    email VARCHAR (255),
    senha VARCHAR (255),
    cpf VARCHAR (255)
);

CREATE TABLE tb_pet(
	id_pet INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    nome VARCHAR (255),
    tipo VARCHAR (255),
    raca VARCHAR (255),
    id_usuario INT,
	FOREIGN KEY(id_usuario) REFERENCES tb_usuario(id_usuario)
    
);

CREATE TABLE tb_consulta(
	id_consulta INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    data_consulta DATETIME,
    valor INT,
    id_pet INT,
    FOREIGN KEY(id_pet) REFERENCES tb_pet(id_pet)
);

INSERT INTO tb_usuario (id_usuario, nome, email, senha, cpf)
VALUES (1,"lucia","lucia001@gmail.com", "gta","175.094.878-89"),
	   (2,"Roberto","roberto002@gmail.com", "12345","605.699.367-13"),
       (3,"claudio", "claudio003@gmail.com","56789","121.791.564-80");

INSERT INTO tb_pet (nome, tipo, raca, id_usuario)
VALUES ("astolfo", "cavalo", "bruto", 1),
	   ("jorge", "cachoro", "pitbul",2),
       ("claudia","peixe","peixe-palhaco",3);
       
INSERT INTO tb_consulta (id_consulta, data_consulta, valor, id_pet)
VALUES (1,"2026-12-28 23:55:59", 250,1),
	   (2,"2021-12-30 23:58:59", 150,2),
       (3,"2022-12-26 23:57:59", 200,3);