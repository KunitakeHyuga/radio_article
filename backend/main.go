package main

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func randomHandler(w http.ResponseWriter, r *http.Request) {
	// CORSヘッダーを追加
	w.Header().Set("Access-Control-Allow-Origin", "*")
	rand.Seed(time.Now().UnixNano())
	// メッセージ構造体とmessagesスライスの定義を削除し、model.goに移動した内容と重複しないようにする。
	// ここではランダムなメッセージを直接生成
	msg := "ランダムなメッセージです。" // 実際のメッセージデータはmodel.goに移動
	fmt.Fprint(w, msg)
}

func main() {
	r := gin.Default()

	// CORS設定
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173", "http://localhost:3000"}, // フロントエンドのURL
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// 記事CRUD
	r.GET("/articles", getArticles)
	r.POST("/articles", AuthMiddleware(), createArticle)
	r.PUT("/articles/:id", AuthMiddleware(), updateArticle)
	r.DELETE("/articles/:id", AuthMiddleware(), deleteArticle)

	// ユーザー登録・ログイン
	r.POST("/register", register)
	r.POST("/login", login)

	// 既存のhttpサーバーはコメントアウトまたは削除
	// http.HandleFunc("/random", randomHandler)
	// fmt.Println("Server started at :8080")
	// http.ListenAndServe(":8080", nil)

	fmt.Println("Gin server started at :8080")
	r.Run(":8080")
}
