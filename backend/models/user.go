package models

import "gorm.io/gorm"

type User struct {
	gorm.Model
	Email      string `gorm:"uniqueIndex" json:"email"`
	Phone      string `gorm:"uniqueIndex" json:"phone"`
	Password   string `json:"-"`
	Name       string `json:"name"`
	Role       string `gorm:"default:user" json:"role"`
	IsVerified bool   `gorm:"default:false" json:"is_verified"`
}

type RegisterRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Phone    string `json:"phone" binding:"required"`
	Password string `json:"password" binding:"required,min=6"`
	Name     string `json:"name" binding:"required"`
}

type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}
