package config

import (
	"devora-backend/models"
	"fmt"
	"log"
	"os"

	"gorm.io/driver/postgres"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	var dialector gorm.Dialector

	dbType := os.Getenv("DB_TYPE")

	if dbType == "sqlite" {
		dbPath := os.Getenv("DB_PATH")
		if dbPath == "" {
			dbPath = "/data/devora.db"
		}
		dialector = sqlite.Open(dbPath)
		log.Printf("Using SQLite database: %s", dbPath)
	} else {
		// PostgreSQL
		dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=UTC",
			os.Getenv("DB_HOST"),
			os.Getenv("DB_USER"),
			os.Getenv("DB_PASSWORD"),
			os.Getenv("DB_NAME"),
			os.Getenv("DB_PORT"),
		)
		dialector = postgres.Open(dsn)
		log.Printf("Using PostgreSQL database: %s", os.Getenv("DB_HOST"))
	}

	database, err := gorm.Open(dialector, &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// Автомиграция
	err = database.AutoMigrate(&models.User{})
	if err != nil {
		log.Fatal("Failed to migrate database:", err)
	}

	// Создаем администратора по умолчанию
	createDefaultAdmin(database)

	DB = database
	log.Println("Database connection established")
}

func createDefaultAdmin(db *gorm.DB) {
	var adminUser models.User
	result := db.Where("email = ?", "admin@devora.com").First(&adminUser)

	if result.Error != nil {
		// Создаем администратора
		adminUser = models.User{
			Email:      "admin@devora.com",
			Name:       "Admin User",
			Password:   "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
			Role:       "admin",
			IsVerified: true,
		}
		db.Create(&adminUser)
		log.Println("Default admin user created: admin@devora.com / password")
	}
}
