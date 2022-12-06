# API QUE GUARDA DADOS DE USUSARIOS DO SISTEMA IMAC
# URL BASE : localhost
# Endpoints:
# localhost/dados (GET)
# localhost/dados/id (GET)
# localhost/dado/id (PUT)
# localhost/dado/id (DELETE)
# localhost/dados (GET)
# Recursos - Dados IMAC

from flask import Flask, jsonify, request
from db import Usuarios

app = Flask(__name__)

# consultar dados


@app.route('/usuarios', methods=['GET'])
def obter_dados_De_usuarios():
    return jsonify(Usuarios)


@app.route('/usuarios/<int:id>', methods=['GET'])
def obter_usuaio_por_id(id):
    for usuario in Usuarios:
        if usuario.get('id') == id:
            return jsonify(usuario)


@app.route('/usuarios/<int:id>', methods=['PUT'])
def alterar_senha(id):
    senha_alterada = request.get_json()
    for indice, usuario in enumerate(Usuarios):
        if usuario.get('id') == id:
            Usuarios[indice].update(senha_alterada)
            return jsonify(Usuarios[indice])


@app.route('/usuarios', methods=['POST'])
def criando_usuario():
    novo_usuario = request.get_json()
    Usuarios.append(novo_usuario)

    return jsonify(Usuarios)


app.add_url_rule('/user/<username>/',
                 view_func=obter_dados_De_usuarios, endpoint='user')

app.run(port=5000, host='localhost', debug=True, use_reloader=True)
