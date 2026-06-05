from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# --- CONFIGURAÇÃO DE CAMINHO ABSOLUTO ---
# Isso garante que o banco seja criado na mesma pasta deste arquivo app.py
base_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(base_dir, 'database.db')

def iniciar_banco():
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    # Tabela de Usuários
    cursor.execute('''CREATE TABLE IF NOT EXISTS usuarios 
                      (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, email TEXT UNIQUE, senha TEXT)''')
    
    # Tabela de Inspeções - IMPORTANTE: Se você deletar o database.db, ela será criada com todas as colunas
    cursor.execute('''CREATE TABLE IF NOT EXISTS inspecoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        local TEXT, 
        ph REAL, 
        turbidez REAL, 
        status TEXT, 
        lat REAL, 
        lng REAL, 
        inspetor TEXT, 
        data TEXT)''')
    conn.commit()
    conn.close()
    print("✅ Banco de dados inicializado com sucesso!")

@app.route('/cadastro', methods=['POST'])
def cadastrar():
    dados = request.get_json()
    nome = dados.get('nome')
    email = dados.get('email')
    senha = dados.get('senha')
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute('INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)', 
                       (nome, email, generate_password_hash(senha)))
        conn.commit()
        conn.close()
        return jsonify({"mensagem": "Sucesso"}), 201
    except Exception as e:
        return jsonify({"erro": str(e)}), 400

@app.route('/login', methods=['POST'])
def login():
    dados = request.get_json()
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    u = cursor.execute('SELECT * FROM usuarios WHERE email = ?', (dados['email'],)).fetchone()
    conn.close()
    if u and check_password_hash(u[3], dados['senha']):
        return jsonify({"nome": u[1]}), 200
    return jsonify({"erro": "Falha"}), 401

@app.route('/inspecoes', methods=['POST', 'GET'])
def gerenciar_inspecoes():
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    if request.method == 'POST':
        d = request.get_json()
        # Pega a hora atual do seu PC (Brasília)
        data_br = datetime.now().strftime('%d/%m/%Y %H:%M')
        
        cursor.execute('''INSERT INTO inspecoes 
                          (local, ph, turbidez, status, lat, lng, inspetor, data) 
                          VALUES (?, ?, ?, ?, ?, ?, ?, ?)''', 
                       (d.get('local'), d.get('ph'), d.get('turbidez'), d.get('status'), 
                        d.get('lat'), d.get('lng'), d.get('inspetor'), data_br))
        conn.commit()
        conn.close()
        print(f"🚀 Nova inspeção salva: {d.get('local')}")
        return jsonify({"msg": "OK"}), 201
    else:
        lista = cursor.execute('SELECT * FROM inspecoes ORDER BY id DESC').fetchall()
        conn.close()
        return jsonify(lista), 200

if __name__ == '__main__':
    iniciar_banco()
    #app.run(debug=True, port=5000)
    app.run(debug=True, host='0.0.0.0', port=5000)