package main

import (
 	"net/http"
)

func HomeHandler(w http.ResponseWriter, r *http.Request) {
	tmpl := template.Must(template.ParseFiles("./pages/index.html"))
	tmpl.Execute(w, nil)
}

func handleHTTPError(w http.ResponseWriter, err error) {
	http.Error(w, err.Error(), http.StatusInternalServerError)
}

func erreurHandler(w http.ResponseWriter, r *http.Request) {
	http.ServeFile(w, r, "./pages/404.html")
}


func setupRoutes() {
	http.HandleFunc("/", HomeHandler)
	http.HandleFunc("/contact", ContactHandle)
	http.HandleFunc("/artistes", artistesHandle)
	http.HandleFunc("/concerts", concertHandler)

	http.HandleFunc("/artiste/", artistePageHandler)

}

func main() {
	// Initialiser le client Spotify
	fs := http.FileServer(http.Dir("static"))
	http.Handle("/static/", http.StripPrefix("/static/", fs))

	setupRoutes()

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		erreurHandler(w, r)
	})

	http.ListenAndServe(":8027", nil)
}
