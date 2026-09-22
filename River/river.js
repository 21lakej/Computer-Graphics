
let cam, world, output;

function setup() {
    let target = document.getElementById('RiverScene');
    cam = new THREE.PerspectiveCamera(90, 300/300, 0.1, 100);
    cam.position.z = 5;

    world = new THREE.Scene();

    output = new THREE.WebGLRenderer({ antilias: true, canvas: target });
    output.setAnimationLoop(loop);
}

function loop() {
    ooutput.render(world, cam);
}

setup();