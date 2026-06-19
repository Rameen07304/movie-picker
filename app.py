from flask import Flask, render_template, abort
from movies import get_movies_by_venue, get_movie_by_id
from dotenv import load_dotenv
import os
load_dotenv()
app = Flask(__name__)

@app.route("/")
def envelope():
    return render_template("envelope.html")

@app.route("/invite")
def landing():
    return render_template("landing.html")

@app.route("/venue")
def venue():
    return render_template("venue.html")

@app.route("/movies/<venue>")
def movies(venue):
    if venue not in ["home", "cinema"]:
        abort(404)
    movie_list = get_movies_by_venue(venue)
    return render_template("movies.html", movies=movie_list, venue=venue)

@app.route("/movie/<movie_id>")
def detail(movie_id):
    movie = get_movie_by_id(movie_id)
    if not movie:
        abort(404)
    formspree = os.getenv("FORMSPREE_ENDPOINT", "")
    return render_template("detail.html", movie=movie, formspree=formspree)

if __name__ == "__main__":
    app.run(debug=True)