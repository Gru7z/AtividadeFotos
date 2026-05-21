const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const foto = document.getElementById('foto');
const btnCapturar = document.getElementById('btnCapturar');
const fotojs = document.getElementById('fotojs');
const zoom = document.getElementById('zoom');
const mapa = document.getElementById('mapa');

let latitude;
let altitude;
let stream;
let cameraIniciada = false;

// Botão único
btnCapturar.addEventListener("click", async () => {

    // Se a câmera ainda não iniciou
    if (!cameraIniciada) {
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false
            });

            video.srcObject = stream;
            cameraIniciada = true;

            // muda o texto do botão
            btnCapturar.textContent = "Tirar Foto";

        } catch (erro) {
            alert(`Erro ao acessar a câmera: ${erro.message}`);
        }

    } else {

        // Capturar foto
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const contexto = canvas.getContext("2d");
        contexto.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imagemDataURL = canvas.toDataURL("image/png");
        fotojs.innerHTML += `
        <div class="card">
        <img src="${imagemDataURL}" class="miniatura">
        <div class="botoes">
        <button onclick="obterLocalizacao()">i</button>
        <button class="x">x</button>
        </div>
        </div>
        `
        const excluir = document.querySelectorAll('.x')
        const card = document.querySelectorAll('.card')

        excluir.forEach(function(botao, index){
            botao.addEventListener("click", function(){
            card[index].remove();
        })
    })
    }
});

function obterLocalizacao() {

    zoom.innerHTML = 'Obtendo localização...';
    mapa.innerHTML = '';

    if (!navigator.geolocation) {

        zoom.innerHTML =
        'Geolocalização não é suportada pelo navegador';

        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(posicao){

            const latitude = posicao.coords.latitude;

            const longitude = posicao.coords.longitude;

            zoom.innerHTML = `
            <p><strong>Latitude:</strong> ${latitude}</p>

            <p><strong>Longitude:</strong> ${longitude}</p>
            `;

            const iframeMapa = `
            <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=${longitude-0.01}%2C${latitude-0.01}%2C${longitude+0.01}%2C${latitude+0.01}&layer=mapnik&marker=${latitude}%2C${longitude}">
            </iframe>
            `;

            mapa.innerHTML = iframeMapa;

        },

        function(erro){

            zoom.innerHTML =
            'Erro ao obter localização: ' + erro.message;

        }

    );

}