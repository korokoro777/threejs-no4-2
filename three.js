import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
const cameraPole = new THREE.Object3D();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 1, 2);
scene.add(cameraPole);
cameraPole.add(camera);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.update();
const directionalLight = new THREE.DirectionalLight(0xffffff);
camera.add(directionalLight);
//背景
const loader = new THREE.TextureLoader();
loader.load("skybox.jpg",
  (texture) => {
    const rt = new THREE.WebGLCubeRenderTarget(texture.image.height);
    rt.fromEquirectangularTexture(renderer, texture);
    scene.background = rt.texture;
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({
      roughness: 0.5,
      metalness: 0.2,
      color: 0x00ffff,
      envMapIntensity: 1, // 環境マップの反射強度
      envMap: texture,   //反射マッピング
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
  }
);

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);
function animate() {
  cameraPole.rotation.y += 0.005;
  renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
