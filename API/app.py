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

app = Flask(__name__)

Usuarios = [
    {
        'id': 1,
        'cpf': 112345,
        'senha': '1234',
        'nomeCompleto': 'usuario 1'
    },
    {
        'id': 2,
        'cpf': 112345,
        'senha': '1234',
        'nomeCompleto': 'usuario 2'
    },
    {
        'id': 3,
        'cpf': 112345,
        'senha': '1234',
        'nomeCompleto': 'usuario 3'
    },

]

# consultar dados


@app.route('/usuarios', methods=['GET'])
def obter_dados_De_usuarios():
    return jsonify(Usuarios)


@app.route('/usuarios/<int:id>', methods=['GET'])
def obter_usuaio_por_id(id):
    for usuario in Usuarios:
        if usuario.get('id') == id:
            return jsonify(usuario)


app.run(port=5000, host='localhost', debug=True)
