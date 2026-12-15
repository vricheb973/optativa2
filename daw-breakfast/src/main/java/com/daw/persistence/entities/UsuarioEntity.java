package com.daw.persistence.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "usuario")
@Getter
@Setter
@NoArgsConstructor
public class UsuarioEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotBlank(message = "El username no puede estar vacío")
	@Size(max = 30, message = "El username no puede superar los 30 caracteres")
	@Column(nullable = false, length = 30, unique = true)
	private String username;

	@NotBlank(message = "El email no puede estar vacío")
	@Size(max = 50, message = "El email no puede superar los 50 caracteres")
	@Email(message = "El formato del email no es válido")
	@Column(nullable = false, length = 50, unique = true)
	private String email;
	
	@NotBlank(message = "La password no puede estar vacía")
	@Size(max = 50, message = "La password no puede superar los 50 caracteres")
	@Column(nullable = false, length = 50)
	private String password;
	

}
