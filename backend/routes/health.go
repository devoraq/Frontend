package routes

import (
	"devora-backend/controllers"

	"github.com/gin-gonic/gin"
)

func HealthRoutes(r *gin.Engine) {
	r.GET("/health", controllers.HealthCheck)
	r.GET("/api/health", controllers.HealthCheck)
}
