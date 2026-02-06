package main

// Article構造体（記事データモデル）
type Article struct {
	ID      int    `json:"id"`
	Title   string `json:"title"`
	Content string `json:"content"`
	Author  string `json:"author"`
}

// User構造体（ユーザーデータモデル）
type User struct {
	ID       int    `json:"id"`
	Username string `json:"username"`
	Password string `json:"password"`
}

// メモリ上のデータ（本番ではDB推奨）
var articles = []Article{
	{ID: 1, Title: "はじめての記事", Content: "これは最初の記事です。", Author: "admin"},
}

var users = []User{
	{ID: 1, Username: "admin", Password: "admin"}, // パスワードは本来ハッシュ化推奨
}
