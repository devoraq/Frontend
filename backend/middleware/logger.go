package middleware

import (
	"time"

	"github.com/gin-gonic/gin"
)

func LoggerMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		// Start timer
		start := time.Now()

		// Process request
		c.Next()

		// Calculate processing time
		duration := time.Since(start)

		// Log details
		gin.DefaultWriter.Write([]byte(
			"Method: " + c.Request.Method +
				" | Path: " + c.Request.URL.Path +
				" | Status: " + string(rune(c.Writer.Status())) +
				" | Duration: " + duration.String() +
				" | Client: " + c.ClientIP() + "\n",
		))
	}
}
