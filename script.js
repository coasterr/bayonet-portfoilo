import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Create the scene, camera, and renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color( "#222222" );

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate ); // call animate once per frame
document.body.appendChild( renderer.domElement );

// Create the lights, which are necessary to both see the model and view it's textures properly.
scene.add( new THREE.AmbientLight( 0xffffff, 1 ) );
const light = new THREE.DirectionalLight( 0xffffff, 2 );
light.position.set( 1, 1, 1 );
scene.add( light );

// Loads the knife model (its textures are inside the file)
const loader = new GLTFLoader();
let knife = null;

loader.load( 'public/knife.glb', function ( gltf ) {
    knife = gltf.scene;
    scene.add( knife );
} );

// Move the camera back so it can see the model
camera.position.z = 0.5;

// Explanation box in top left corner
const info = document.createElement( 'div' );
info.innerHTML = `
    <h2>Knife Practice Mesh</h2>
    <p>A 3D Modeling practice excerise to create a Bayonet knife, modeled in Blender, textured in Adobe Substance Painter, and exported as a .glb file to be displayed with WebGL via three.js.</p>
    <h3>About the modeling & texturing</h3>
    <p>The knife was modeled in Blender, using a combination of box modeling and edge extrusion techniques. A low-poly version was created to take advantage of the normal map and unwrapped before being sent off to Adobe Substance Painter. </p>
    <p> In Substance Painter, the textures were generated and applied in their specific areas while taking advantage of the PBR (Physically Based Rendering) workflow.</p>
    <h3>About the file format</h3>
    <p>The model is exported as a .glb file, which is a binary version of the glTF format. This format is efficient for web applications, allowing for fast loading and rendering of 3D models. The .glb format also supports information attached to the model, such as textures, animations, and metadata.</p>
`;
info.style.cssText = `
    position: fixed;
    top: 20px;
    left: 20px;
    max-width: 400px;
    padding: 0px 16px;
    color: white;
    background: rgba(12, 12, 12, 0.5);
    font: 14px/1.4 sans-serif;
    border-radius: 12px;
`;
// Append info box to document body so it appears on top of the 3D view
document.body.appendChild( info );

// Keeps the 3D view matching the window size
function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    // Shift the view right by 15% of the window width to make room for the text box
    camera.setViewOffset( window.innerWidth, window.innerHeight, -window.innerWidth * 0.15, 0, window.innerWidth, window.innerHeight );
    renderer.setSize( window.innerWidth, window.innerHeight );
}
window.addEventListener( 'resize', onResize );
onResize(); // Run once at the start

// Runs every frame: spins the knife, then draws the scene
function animate( time ) {
    if ( knife ) knife.rotation.y = time / 5000;
    renderer.render( scene, camera );
}