package com.jordy.curso.springboot.backend.backend_products;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.rest.core.config.RepositoryRestConfiguration;
import org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer;
import org.springframework.web.servlet.config.annotation.CorsRegistry;

import com.jordy.curso.springboot.backend.backend_products.entities.Product;

@Configuration
public class DataRestConfig implements RepositoryRestConfigurer{

    @Override
    public void configureRepositoryRestConfiguration(RepositoryRestConfiguration config, CorsRegistry cors) {

        config.exposeIdsFor(Product.class);

        // Configuración de CORS
        cors.addMapping("/**") // Permite acceso a todos los endpoints
            .allowedOrigins("http://localhost:4200") // Permitir peticiones desde tu frontend en Angular
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Métodos permitidos
            .allowedHeaders("*"); // Permitir todos los encabezados
    }
    
}
