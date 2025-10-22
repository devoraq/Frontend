#!/bin/bash

echo "Initializing Devora Backend..."

cd backend

# Проверяем установлен ли Go
if ! command -v go &> /dev/null; then
    echo "Error: Go is not installed. Please install Go 1.21 or later."
    exit 1
fi

# Скачиваем зависимости
echo "Downloading Go dependencies..."
go mod download

# Проверяем наличие необходимых пакетов
echo "Verifying dependencies..."
go mod verify

# Собираем приложение
echo "Building application..."
go build -o main .

echo "Backend initialization completed successfully!"