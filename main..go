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
	tmpl := template.Must(template.ParseFiles("./pages/calculatrice.html"))
	tmpl.Execute(w, nil)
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

	setupRoutes()

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		erreurHandler(w, r)
	})

	http.ListenAndServe(":8028", nil)
}
