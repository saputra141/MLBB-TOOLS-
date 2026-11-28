from flask import Flask, render_template, request, jsonify
import math

app = Flask(__name__)

# Route Utama
@app.route('/')
def index():
    return render_template('index.html')

# API untuk Kalkulator Winrate
@app.route('/api/calculate-wr', methods=['POST'])
def calculate_wr():
    try:
        data = request.json
        t_match = int(data.get('total_match'))
        t_wr = float(data.get('total_wr'))
        target_wr = float(data.get('target_wr'))

        if target_wr >= 100 or target_wr <= t_wr:
            return jsonify({"status": "error", "message": "Target WR harus lebih tinggi dari WR saat ini dan di bawah 100%"}), 400

        # Rumus: Win = (Total Match * Winrate)
        current_win = math.floor(t_match * (t_wr / 100))
        
        # Rumus: (Current Win + X) / (Total Match + X) = Target WR
        # X = (TargetWR * TotalMatch - CurrentWin) / (1 - TargetWR)
        needed_win = math.ceil((target_wr / 100 * t_match - current_win) / (1 - target_wr / 100))

        return jsonify({
            "status": "success",
            "needed_win": needed_win,
            "total_match_future": t_match + needed_win
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# API untuk Daftar Hero (Simulasi Database)
@app.route('/api/heroes')
def get_heroes():
    heroes = [
        {"id": 1, "name": "Miyabi", "role": "Marksman"},
        {"id": 2, "name": "Gusion", "role": "Assassin"},
        {"id": 3, "name": "Chou", "role": "Fighter"},
        {"id": 4, "name": "Tigreal", "role": "Tank"},
        {"id": 5, "name": "Nana", "role": "Mage"}
    ]
    return jsonify(heroes)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
