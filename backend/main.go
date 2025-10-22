package main

import (
	"devora-backend/config"
	"devora-backend/middleware"
	"devora-backend/routes"

	"github.com/gin-gonic/gin"
)

func main() {
	// Инициализация базы данных
	config.ConnectDatabase()

	r := gin.Default()

	// Middleware
	r.Use(middleware.CORSMiddleware())
	r.Use(middleware.LoggerMiddleware())

	// Health check route
	routes.HealthRoutes(r)

	// API Routes
	routes.AuthRoutes(r)
	routes.UserRoutes(r)
	routes.AdminRoutes(r)

	// Default route
	r.GET("/", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"message": "Devora Backend API",
			"version": "1.0.0",
		})
	})

	r.Run(":8080")
}
