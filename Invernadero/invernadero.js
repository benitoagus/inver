// 🔹 Configuración Firebase
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6E9rSKkf6mb811vnDK215Nprzf7timcA",
  authDomain: "invernadero-d9fc0.firebaseapp.com",
  projectId: "invernadero-d9fc0",
  storageBucket: "invernadero-d9fc0.firebasestorage.app",
  messagingSenderId: "907635774349",
  appId: "1:907635774349:web:b991e6c21c94d576a0a3c4",
  measurementId: "G-H5K8LXSW60"
};


firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// 🔹 Elementos HTML
const loginDiv = document.getElementById('login');
const secundariaDiv = document.getElementById('secundaria');
const bienvenida = document.getElementById('bienvenida');
const tablaBody = document.querySelector('#tablaPlantas tbody');

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nombrePlantaInput = document.getElementById('nombrePlanta');
const codigoPlantaInput = document.getElementById('codigoPlanta');
const buscarPlantaInput = document.getElementById('buscarPlanta');

const btnLogin = document.getElementById('btnLogin');
const btnRegistrar = document.getElementById('btnRegistrar');
const btnCerrar = document.getElementById('btnCerrar');
const btnBuscar = document.getElementById('btnBuscar');

// 🔹 Login
btnLogin.addEventListener('click', () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  auth.signInWithEmailAndPassword(email, password)
    .then(userCredential => {
      const user = userCredential.user;
      loginDiv.style.display = 'none';
      secundariaDiv.style.display = 'block';
      bienvenida.innerText = `¡Bienvenido, ${user.email}!`;
      tablaBody.innerHTML = ''; // No mostrar nada al entrar
    })
    .catch(error => alert("Error: " + error.message));
});

// 🔹 Registrar Planta
btnRegistrar.addEventListener('click', () => {
  const nombrePlanta = nombrePlantaInput.value.trim();
  const codigoPlanta = codigoPlantaInput.value.trim();
  const user = auth.currentUser;

  if(nombrePlanta && codigoPlanta && user) {
    db.collection('plantas').add({
      nombrePlanta,
      codigoPlanta,
      registradoPor: user.email,
      fecha: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
      alert("Planta registrada correctamente ✅");
      nombrePlantaInput.value = '';
      codigoPlantaInput.value = '';
    });
  } else {
    alert('Completa todos los campos');
  }
});

// 🔹 Buscar plantas por nombre o código
btnBuscar.addEventListener('click', () => {
  const query = buscarPlantaInput.value.trim().toLowerCase();
  if(!query) {
    alert("Escribe algo para buscar");
    return;
  }

  db.collection('plantas').get().then(snapshot => {
    tablaBody.innerHTML = '';
    let encontrado = false;

    snapshot.forEach(doc => {
      const data = doc.data();
      if(data.nombrePlanta.toLowerCase().includes(query) || data.codigoPlanta.toLowerCase().includes(query)) {
        encontrado = true;
        const fila = document.createElement('tr');
        fila.innerHTML = `
          <td>${data.nombrePlanta}</td>
          <td>${data.codigoPlanta}</td>
          <td>${data.registradoPor}</td>
        `;
        tablaBody.appendChild(fila);
      }
    });

    if(!encontrado) {
      alert("No se encontró ninguna planta con ese nombre o código ❌");
    }
  });
});

// 🔹 Cerrar sesión
btnCerrar.addEventListener('click', () => {
  auth.signOut().then(() => {
    secundariaDiv.style.display = 'none';
    loginDiv.style.display = 'block';
    emailInput.value = '';
    passwordInput.value = '';
    buscarPlantaInput.value = '';
    tablaBody.innerHTML = '';
  });
});