from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# TERCERO: Creamos una lista en Python para almacenar los datos (nuestra base de datos falsa)
base_de_datos = []

@app.route('/')
def inicio():
    # Renderizamos la vista principal y le mandamos nuestra lista de datos
    return render_template('index.html', usuarios=base_de_datos)

@app.route('/insertar', methods=['POST'])
def insertar():
    # CUARTO: Recibir y capturar los valores del formulario
    nombre = request.form.get('nombre')
    correo = request.form.get('correo')
    
    # Guardar los datos en la lista si no están vacíos
    if nombre and correo:
        base_de_datos.append({'nombre': nombre, 'correo': correo})
    
    # Después de guardar, recargamos la página principal para ver la tabla
    return redirect(url_for('inicio'))

if __name__ == '__main__':
    app.run(debug=True)