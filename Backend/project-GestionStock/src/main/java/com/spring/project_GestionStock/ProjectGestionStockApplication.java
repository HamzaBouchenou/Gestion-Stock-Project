package com.spring.project_GestionStock;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@EnableMethodSecurity
@SpringBootApplication
public class ProjectGestionStockApplication {

	public static void main(String[] args) {
		SpringApplication.run(ProjectGestionStockApplication.class, args);
	}

}
