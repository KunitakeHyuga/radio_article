package main

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v4"
)

var jwtKey = []byte("your_secret_key") // 本番では安全なランダム値に

type Claims struct {
	Username string `json:"username"`
	jwt.RegisteredClaims
}

// JWTトークン生成
func generateJWT(username string) (string, error) {
	expirationTime := time.Now().Add(24 * time.Hour)
	claims := &Claims{
		Username: username,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
		},
	}
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(jwtKey)
}

// JWT認証ミドルウェア
func AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		tokenString := c.GetHeader("Authorization")
		if len(tokenString) > 7 && tokenString[:7] == "Bearer " {
			tokenString = tokenString[7:]
		} else {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "トークンが必要です"})
			c.Abort()
			return
		}
		claims := &Claims{}
		token, err := jwt.ParseWithClaims(tokenString, claims, func(token *jwt.Token) (interface{}, error) {
			return jwtKey, nil
		})
		if err != nil || !token.Valid {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "無効なトークンです"})
			c.Abort()
			return
		}
		c.Set("username", claims.Username)
		c.Next()
	}
}

// 記事一覧取得
func getArticles(c *gin.Context) {
	c.JSON(200, articles)
}

// 記事新規作成
func createArticle(c *gin.Context) {
	var newArticle Article
	if err := c.ShouldBindJSON(&newArticle); err != nil {
		c.JSON(400, gin.H{"error": "不正なリクエストです"})
		return
	}
	newArticle.ID = len(articles) + 1
	articles = append(articles, newArticle)
	c.JSON(201, newArticle)
}

// 記事更新
func updateArticle(c *gin.Context) {
	idParam := c.Param("id")
	var id int
	_, err := fmt.Sscanf(idParam, "%d", &id)
	if err != nil {
		c.JSON(400, gin.H{"error": "IDが不正です"})
		return
	}

	var updateArticle Article
	if err := c.ShouldBindJSON(&updateArticle); err != nil {
		c.JSON(400, gin.H{"error": "不正なリクエストです"})
		return
	}

	for i, a := range articles {
		if a.ID == id {
			articles[i].Title = updateArticle.Title
			articles[i].Content = updateArticle.Content
			c.JSON(200, articles[i])
			return
		}
	}
	c.JSON(404, gin.H{"error": "記事が見つかりません"})
}

// 記事削除
func deleteArticle(c *gin.Context) {
	idParam := c.Param("id")
	var id int
	_, err := fmt.Sscanf(idParam, "%d", &id)
	if err != nil {
		c.JSON(400, gin.H{"error": "IDが不正です"})
		return
	}

	for i, a := range articles {
		if a.ID == id {
			articles = append(articles[:i], articles[i+1:]...)
			c.JSON(200, gin.H{"message": "削除しました"})
			return
		}
	}
	c.JSON(404, gin.H{"error": "記事が見つかりません"})
}

// ユーザー登録
func register(c *gin.Context) {
	var newUser User
	if err := c.ShouldBindJSON(&newUser); err != nil {
		c.JSON(400, gin.H{"error": "不正なリクエストです"})
		return
	}
	newUser.ID = len(users) + 1
	users = append(users, newUser)
	c.JSON(201, newUser)
}

// ログイン
func login(c *gin.Context) {
	var loginUser User
	if err := c.ShouldBindJSON(&loginUser); err != nil {
		c.JSON(400, gin.H{"error": "不正なリクエストです"})
		return
	}
	for _, u := range users {
		if u.Username == loginUser.Username && u.Password == loginUser.Password {
			token, err := generateJWT(u.Username)
			if err != nil {
				c.JSON(500, gin.H{"error": "トークン生成失敗"})
				return
			}
			c.JSON(200, gin.H{"token": token})
			return
		}
	}
	c.JSON(401, gin.H{"error": "ユーザー名またはパスワードが違います"})
}
