# Analog WakaTime Nginx Infrastructure

Централизованный репозиторий Nginx-конфигураций для тестовых, production и служебных окружений Analog WakaTime.

## Структура репозитория

```text
admin/
docs/
frontend/
main/
test/
```

Каждая директория содержит собственный Nginx-конфиг, Dockerfile и docker-compose файл.

---

# Локальный запуск фронтенда

## 1. Добавить домен в hosts

Linux:

```bash
sudo nano /etc/hosts
```

Добавить строку:

```text
127.0.0.1 test.analogwakatime.com
```

Проверить:

```bash
ping test.analogwakatime.com
```

---

# Установка mkcert

Для корректной работы Secure Cookie и HTTPS используется локальный сертификат через mkcert.

## Arch Linux

```bash
sudo pacman -S mkcert
```

## Ubuntu / Debian

```bash
sudo apt update
sudo apt install mkcert
```

Если пакет отсутствует:

```bash
sudo apt install libnss3-tools
```

## Fedora

```bash
sudo dnf install mkcert
```

## OpenSUSE

```bash
sudo zypper install mkcert
```

---

# Создание локального Certificate Authority

Выполняется один раз на машине разработчика:

```bash
mkcert -install
```

---

# Генерация сертификата

Перейти в директорию nginx/ssl:

```bash
mkdir -p nginx/ssl
cd nginx/ssl
```

Сгенерировать сертификат:

```bash
mkcert test.analogwakatime.com
```

Будут созданы файлы:

```text
test.analogwakatime.com.pem
test.analogwakatime.com-key.pem
```

---

# Docker Compose

Сборка и запуск:

```bash
docker compose -f docker-compose-front-nginx.yml up --build -d
```

Остановка:

```bash
docker compose -f docker-compose-front-nginx.yml down
```

Просмотр логов:

```bash
docker compose -f docker-compose-front-nginx.yml logs -f
```

---

# Проверка Nginx

Проверить конфигурацию:

```bash
docker exec -it <nginx-container> nginx -t
```

Перезагрузить конфиг:

```bash
docker exec -it <nginx-container> nginx -s reload
```

---

# Проверка сертификата

Открыть:

```text
https://test.analogwakatime.com
```

Если сертификат создан через mkcert и установлен локальный CA, браузер не должен показывать предупреждений безопасности.

---

# Типичные проблемы

## Авторизация не работает

Убедитесь, что используется HTTPS:

```text
https://test.analogwakatime.com
```

Secure Cookie не работают через HTTP.

---

## Домен не открывается

Проверить запись:

```bash
cat /etc/hosts
```

Должна присутствовать строка:

```text
127.0.0.1 test.analogwakatime.com
```

---

## Nginx не стартует

Проверить конфигурацию:

```bash
nginx -t
```

или

```bash
docker logs <nginx-container>
```

---

# Рекомендации

* Не коммитить сертификаты и приватные ключи.
* Добавлять *.pem и *.key в .gitignore.
* Использовать mkcert для локальной разработки.
* Все тестовые окружения запускать через HTTPS.
