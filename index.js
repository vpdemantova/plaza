import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const scene = new THREE.Scene();
const canvas = document.getElementById("canvas");
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight,
};

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 3;

const loader = new GLTFLoader();
loader.load(
    "./glance.glb",
    function (glb) {
        // glb.scene.children
        console.log(glb.scene.children);
        glb.scene.traverse((child) => {
            if (child.isMesh) {
                // console.log(child.material);
                child.castShadow = true;
                child.receiveShadow = true;
                // child.material.metalness = 0.5;
            }
        });
        scene.add(glb.scene);
    },
    undefined,
    function (error) {
        console.error(error);
    },
);

const sun = new THREE.DirectionalLight( 0xFFFFFF );
sun.castShadow = true;
sun.position.set(50, 50, 0);
sun.target.position.set(75, 0, 25)
sun.shadow.mapSize.width = 4096;
sun.shadow.mapSize.height = 4096;
sun.shadow.camera.left = -50;
sun.shadow.camera.right = 50;
sun.shadow.camera.top = 50;
sun.shadow.camera.bottom = -50;
sun.shadow.normalBias = 0.1;
scene.add( sun );

const shadowHelper = new THREE.CameraHelper(sun.shadow.camera);
scene.add( shadowHelper );
const helper = new THREE.DirectionalLightHelper( sun, 2 );
scene.add( helper );

const light = new THREE.AmbientLight(0x404040, 1); // soft white light
scene.add(light);

const camera = new THREE.PerspectiveCamera( 75, sizes.width / sizes.height, 0.1, 1000, );
const aspect = sizes.width / sizes.height;
// const camera = new THREE.OrthographicCamera( -aspect * 50, aspect * 50, 50, -50, 1, 1000 );
scene.add( camera );

camera.position.x = 64;
camera.position.y = 12;
camera.position.z = 6;

const controls = new OrbitControls(camera, canvas);
controls.update();

function handleResize() {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    const aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    // ort. cam.
    // camera.left = -aspect * 50;
    // camera.right = aspect * 50;
    // camera.top = 50;
    // camera.bottom = -50;
}

window.addEventListener("resize", handleResize);

function animate() {
    // console.log(camera.position);
    renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
