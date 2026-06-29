// mensajeError.style.display = 'none';

function validarFormulario() {
    const inputNombre = document.getElementById('inputNombre');
    const inputEmail = document.getElementById('inputEmail');
    const inputRut = document.getElementById('inputRut');
    const inputFechaNacimiento = document.getElementById('inputFechaNacimiento');
    const selectGenero = document.getElementById('selectGenero');
    const inputDireccion = document.getElementById('inputDireccion');
    const selectNacionalidad = document.getElementById('selectNacionalidad');
    const inputFoto = document.getElementById('inputFoto');
    const inputContrasena = document.getElementById('inputContrasena');
    const inputRepetirContrasena = document.getElementById('inputRepetirContrasena');
    let formularioValido = true;

    if (!validarInput(inputNombre)) { 
        formularioValido = false; 
    };
    if (!validarEmail(inputEmail)) { 
        formularioValido = false; 
    };
    if (!validarRut(inputRut)) { 
        formularioValido = false; 
    };
    if (!validarInput(inputFechaNacimiento)) { 
        formularioValido = false; 
    };
    if (!validarInput(selectGenero)) { 
        formularioValido = false; 
    };
    if (!validarInput(inputDireccion)) { 
        formularioValido = false; 
    };
    if (!validarInput(selectNacionalidad)) { 
        formularioValido = false; 
    };
    if (!validarInput(inputFoto) || !validarFoto(inputFoto)) { 
        formularioValido = false; 
    };
    if (!validarInput(inputContrasena) || !validarContrasenaSegura(inputContrasena)) { 
        formularioValido = false; 
    };
    if (!validarRepetirContrasena(inputRepetirContrasena)) { 
        formularioValido = false; 
    };

    if (formularioValido) {
        alert('Formulario Válido!\nEnviando datos al servidor!');
    } else {
        alert('Formulario Inválido!\nRevise los campos en rojo!.');
    }
}

function validarInput(input) {
    const esValido = input.value.trim() !== '';
    return cambiarEstadoInput(input, esValido);
}

function validarEmail(input) {
    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (input.value.trim() === '') return cambiarEstadoInput(input, false);
    const esValido = regexEmail.test(input.value);
    return cambiarEstadoInput(input, esValido);
}

function validarContrasenaSegura(input) {
    const regexContrasenaSegura = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    const esValido = regexContrasenaSegura.test(input.value);
    return cambiarEstadoInput(input, esValido);
}

function validarRepetirContrasena(input) {
    const inputContrasenaOriginal = document.getElementById('inputContrasena').value;
    const esValido = input.value.trim() !== '' && input.value === inputContrasenaOriginal;
    return cambiarEstadoInput(input, esValido);
}
        
function validarFoto(input) {
    const tiposPermitidos = ['image/jpeg', 'image/png'];
    const archivo = input.files[0];
    if (archivo && tiposPermitidos.includes(archivo.type)) {
        return cambiarEstadoInput(input, true);
    } else {
        return cambiarEstadoInput(input, false);
    }
}

function validarRut(input) {
    const rut= input.value.replace(/[\.-]/g, '').trim();
    if (rut.length < 7 || rut.length > 9) return cambiarEstadoInput(input, false);
    const cuerpo = rut.slice(0, -1);
    const dv = rut.slice(-1).toUpperCase();
    if (!/^[0-9]+$/.test(cuerpo)) return cambiarEstadoInput(input, false);
    
    let suma = [...cuerpo].reverse().reduce((acc, num, i) => acc + num * ((i % 6) + 2), 0);
    const dvCalculado = 11 - (suma % 11);
    const dvValido = dvCalculado === 11 ? '0' : dvCalculado === 10 ? 'K' : String(dvCalculado);
    
    return cambiarEstadoInput(input, dvValido === dv);
}

function cambiarEstadoInput(input, esValido) {
    if (esValido) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        return true;
    } else {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
        return false;
    }
}

function limpiarFormulario() {
    const formulario = document.getElementById('formularioRegistro');
    formulario.querySelectorAll('input, select').forEach(elemento => elemento.value = '');
    formulario.querySelectorAll('input, select').forEach(elemento => elemento.classList.remove('is-valid', 'is-invalid'));
}