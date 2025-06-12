package main

import (
	"net/http"
	"text/template"
)

func HomeHandler(w http.ResponseWriter, r *http.Request) {
	tmpl := template.Must(template.ParseFiles("./pages/index.html"))
	tmpl.Execute(w, nil)
}

func CalculatriceHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./pages/Projet_Cal/calculatrice.html")
}

func ContactHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./pages/form-contact.html")
}

func PokedexHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./page/pokedex/Pokedex.html")
}

func DetailHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./page/pokedex/detail.html")
}

// func handleHTTPError(w http.ResponseWriter, err error) {
// 	http.Error(w, err.Error(), http.StatusInternalServerError)
// }

func erreurHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./pages/404.html")
}

func setupRoutes() {
	http.HandleFunc("/index", HomeHandler)
	http.HandleFunc("/calculatrice", CalculatriceHandler)
	http.HandleFunc("/contact", ContactHandler)
	http.HandleFunc("/pokedex", PokedexHandler)
	http.HandleFunc("/pokedex/detail", DetailHandler)
	http.HandleFunc("/404", erreurHandler)
}

func main() {
	fs := http.FileServer(http.Dir("static"))
	http.Handle("/static/", http.StripPrefix("/static/", fs))

	// Serveur des fichiers depuis le dossier Calculatrice
	calculatriceFs := http.FileServer(http.Dir("Calculatrice"))
	http.Handle("/Calculatrice/", http.StripPrefix("/Calculatrice/", calculatriceFs))

	// Serveur des fichiers depuis le dossier Pokedex
	pokedexFs := http.FileServer(http.Dir("Pokedex"))
	http.Handle("/Pokedex/", http.StripPrefix("/Pokedex/", pokedexFs))

	// Serveur des fichiers depuis le dossier page/pokedex
	pokedexPageFs := http.FileServer(http.Dir("page/pokedex"))
	http.Handle("/page/pokedex/", http.StripPrefix("/page/pokedex/", pokedexPageFs))

	setupRoutes()

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		erreurHandler(w, r)
	})

	http.ListenAndServe(":8036", nil)
}
