package controllers

import (
	"devora-backend/config"
	"net/http"

	"github.com/gin-gonic/gin"
)

func HealthCheck(c *gin.Context) {
	// Проверяем подключение к базе данных
	var dbStatus string
	sqlDB, err := config.DB.DB()
	if err != nil {
		dbStatus = "error"
	} else {
		err = sqlDB.Ping()
		if err != nil {
			dbStatus = "error"
		} else {
			dbStatus = "healthy"
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"status":   "healthy",
		"database": dbStatus,
		"service":  "devora-backend",
	})
}
