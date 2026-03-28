const strings = document.querySelectorAll(".string");


function playNote(freq) {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playSoftString(freq) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        // 🎵 Soft waveform
        osc.type = "sawtooth"; // smoothest sound
        osc.frequency.value = freq;

        // 🎚️ Low-pass filter (removes harshness)
        filter.type = "lowpass";
        filter.frequency.value = 200;

        // 🎧 Gentle volume envelope (soft attack + long decay)
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.5);

        // connect nodes
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 2);
    }

    // click events
    strings.forEach(el => {
        el.addEventListener("mousemove", () => {
            const freq = parseFloat(el.dataset.freq);
            playSoftString(freq);
        });
    });

}

function animateStrings() {

    strings.forEach((string) => {

        const initialPath = string.getAttribute("d");

        string.addEventListener("mousemove", (e) => {
            const bounds = string.getBoundingClientRect();

            // Get position RELATIVE to string
            const x = e.clientX - bounds.left;
            const y = e.clientY - bounds.top;

            // Clamp Y so it doesn’t go crazy
            const curveY = Math.max(-50, Math.min(50, y - bounds.height / 2));

            const newPath = `M 0 ${bounds.height / 2} Q ${x} ${bounds.height / 2 + curveY} 1000 ${bounds.height / 2}`;

            gsap.to(string, {
                attr: { d: newPath },
                duration: 0.2,
                ease: "power5.out"
            });
        });

        string.addEventListener("mouseleave", () => {
            gsap.to(string, {
                attr: { d: initialPath },
                duration: 1.2,
                ease: "elastic.out(1, 0.4)" // 🎸 string bounce
            });
        });

    });


}

playNote();
animateStrings();
