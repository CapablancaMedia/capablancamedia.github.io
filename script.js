/*Klassiek home toets*/

    const knop = document.getElementById('home-toets');
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();

    function speelKlik() {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // Totale lengte van het geluid (90ms voor indrukken + terugveren)
        const bufferSize = audioCtx.sampleRate * 0.09; 
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);

        // Moment van de tweede tik (na 45ms)
        const tweedeTik = Math.floor(audioCtx.sampleRate * 0.045); 

        for (let i = 0; i < bufferSize; i++) {
            const tik1 = Math.exp(-i / (audioCtx.sampleRate * 0.005));
            const tik2 = i > tweedeTik ? Math.exp(-(i - tweedeTik) / (audioCtx.sampleRate * 0.007)) * 0.75 : 0;
            data[i] = (Math.random() * 2 - 1) * (tik1 + tik2);
        }

        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;

        // Filter voor holle, klassieke plastic klank
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1150; 
        filter.Q.value = 2.2;

        // Volume
        const gain = audioCtx.createGain();
        gain.gain.value = 2.0;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(0);
    }

    // Speelt direct af bij het indrukken van de knop
    knop.addEventListener('pointerdown', speelKlik);

    // Opent de pagina nadat de dubbele klik klaar is
    knop.addEventListener('click', function(e) {
        e.preventDefault();
        const doelPagina = this.getAttribute('data-url');

        setTimeout(() => {
            window.location.href = doelPagina;
        }, 150);
    });

    /*------------------------------------------------------------------------------------------------------------------*/