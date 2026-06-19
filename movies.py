# Add your own movies here! Each movie needs:
# id, title, venue ("home" or "cinema"), genre, duration, description, trailer, poster, accent

MOVIES = [
    {
        "id": "movie-1",
        "title": "Your Movie Title",
        "venue": "home",
        "genre": ["Genre1", "Genre2"],
        "duration": "1h 30m",
        "description": "A short description of the movie goes here.",
        "trailer": "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
        "poster": "movie1.jpg",
        "accent": "#f9c4d2",
    },
    {
        "id": "movie-2",
        "title": "Another Movie Title",
        "venue": "cinema",
        "genre": ["Genre1", "Genre2"],
        "duration": "2h 00m",
        "description": "A short description of the movie goes here.",
        "trailer": "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
        "poster": "movie2.jpg",
        "accent": "#a8d8ea",
    },
    # add more movies...
]

def get_movies_by_venue(venue):
    return [m for m in MOVIES if m["venue"] == venue]

def get_movie_by_id(movie_id):
    return next((m for m in MOVIES if m["id"] == movie_id), None)