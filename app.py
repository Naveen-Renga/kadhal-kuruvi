from flask import Flask, render_template, request, jsonify
import sqlite3
import random

app = Flask(__name__)

# SQLite DB file
DB_NAME = 'kadhal_kuruvi.db'

# Love letter templates
love_letters = [
    {
        "title": "My Dearest {girl}",
        "content": "Every moment with you, {girl}, feels like a dream come true. I cherish your smile and your heart."
    },
    {
        "title": "To My Sweet {girl}",
        "content": "You are my sunshine, {girl}. My heart beats only for you. I promise to love you forever."
    },
    {
        "title": "Beloved {girl},",
        "content": "Since the day I met you, my world changed. You complete me in every way. Let's write our story together."
    }
]

# Love failure breakup Tamil songs with YouTube URLs
love_failure_songs = [
    {"title": "Hosanna - Vinnaithaandi Varuvaayaa", "url": "https://youtu.be/YFYiTS46x-8?si=kIqgkZZZTRixW7kI"},
    {"title": "Enna Solla Pogirai - Kandukondain Kandukondain", "url": "https://youtu.be/Gep0IzKTcFI?si=Y1XRDbgtpjilPl3_"},
    {"title": "kanave kanave -Devid", "url": "https://youtu.be/Q-_cu_78eIA?si=9f8Z8US4AhcC5NAF"},
    {"title": "Anjala - varanam 1000", "url": "https://youtu.be/5yjy7djTUDc?si=DC5kNkEfGLWjnY4Q"},
    {"title": "Kannadi poove - Retro", "url": "https://youtu.be/eNX9VqUzBco?si=uZUHkfJXg1H_U63C"},
    {"title": "kadhal en kadhal - mayakam enna ", "url": "https://youtu.be/5lzn95_gD3w?si=WMdqnVSfmrZoFtjq"},
   
    
    
]

# Initialize DB and create table if not exists
def init_db():
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS love_percentage (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            boy_name TEXT NOT NULL,
            girl_name TEXT NOT NULL,
            percentage INTEGER NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

init_db()

@app.route('/')
def index():
    return render_template('index.html')  # Your main HTML file

@app.route('/love_percentage', methods=['POST'])
def love_percentage():
    data = request.json
    boy = data.get('boy_name', '').strip()
    girl = data.get('girl_name', '').strip()

    if not boy or not girl:
        return jsonify({'error': 'Both boy_name and girl_name are required.'}), 400

    # Simple love percentage calculation (random for demo)
    percent = random.randint(40, 100)

    # Save to DB
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute('INSERT INTO love_percentage (boy_name, girl_name, percentage) VALUES (?, ?, ?)', (boy, girl, percent))
    conn.commit()
    conn.close()

    return jsonify({'percentage': percent})

@app.route('/love_letter', methods=['GET'])
def love_letter():
    girl_name = request.args.get('name', 'Dear').strip()
    if not girl_name:
        girl_name = 'Dear'
    letter = random.choice(love_letters)
    title = letter['title'].format(girl=girl_name)
    content = letter['content'].format(girl=girl_name)
    return jsonify({"title": title, "content": content})

@app.route('/love_failure_songs', methods=['GET'])
def love_failure_songs_api():
    # Return random 3 breakup songs with titles and URLs
    songs = random.sample(love_failure_songs, 3)
    return jsonify({"songs": songs})
import os


@app.route('/song_list/<category>')
def get_song_list(category):
    valid_categories = ['committed', 'breakup', 'one_side']
    if category not in valid_categories:
        return jsonify({'error': 'Invalid category'}), 400

    folder_path = os.path.join('static', 'songs', category)
    if not os.path.exists(folder_path):
        return jsonify({'songs': []})

    songs = [f"/static/songs/{category}/{file}" for file in os.listdir(folder_path) if file.endswith('.mp3')]
    return jsonify({'songs': songs})

if __name__ == '__main__':
    app.run(debug=True)
