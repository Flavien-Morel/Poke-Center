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

// func handleHTTPError(w http.ResponseWriter, err error) {
// 	http.Error(w, err.Error(), http.StatusInternalServerError)
// }

func erreurHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./pages/404.html")
}

func setupRoutes() {
	http.HandleFunc("/index", HomeHandler)
	http.HandleFunc("/calculatrice", CalculatriceHandler)

}

func main() {
	fs := http.FileServer(http.Dir("static"))
	http.Handle("/static/", http.StripPrefix("/static/", fs))

	// Serveur des fichiers depuis le dossier Calculatrice
	calculatriceFs := http.FileServer(http.Dir("Calculatrice"))
	http.Handle("/Calculatrice/", http.StripPrefix("/Calculatrice/", calculatriceFs))

	setupRoutes()

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		erreurHandler(w, r)
	})

	http.ListenAndServe(":8031", nil)
}
