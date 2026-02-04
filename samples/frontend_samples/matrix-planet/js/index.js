//imported THREE from https://cdnjs.cloudflare.com/ajax/libs/three.js/84/three.js
//imported THREE.OrbitControls from https://threejs.org/examples/js/controls/OrbitControls.js

///Basic scene
let T = THREE

const renderer = new T.WebGLRenderer(),
      scene = new T.Scene(),
      camera = new T.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 10000),
      controls = new T.OrbitControls(camera, renderer.domElement),
      
      aLight = new T.AmbientLight(0x222222),
      dLight = new T.DirectionalLight(0xffffff, 0.5),
      gridXZ = new T.GridHelper(100, 10),
      
      flatGeom = (type, ...args) => {
        let geom = new T[type[0].toUpperCase() + type.slice(1, Infinity) +'Geometry'](...args)

        geom.computeFlatVertexNormals()

        return geom
      }
    
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
document.body.appendChild(renderer.domElement)

camera.position.x = 5
camera.position.y = 5
camera.position.z = 5
camera.lookAt(new T.Vector3(0, 0, 0))

dLight.position.set(50, 20, 0)
dLight.castShadow = true
dLight.shadow.mapSize.width = dLight.shadow.mapSize.height = 64

scene.add(aLight)
scene.add(dLight)
scene.add(gridXZ)

window.addEventListener('resize', (function size () {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  
  renderer.setSize(window.innerWidth, window.innerHeight)
  
  return size
})())






////////// orbits with matrices

function Orbiter (orbitRad = 3, orbitTime = 1, orbitInc = 0, orbitPhs = 0, rotTime = 1, rotInc = 0, rotPhs = 0, prcTime = 0, prcPhs = 0) {
  this.orbitRad = orbitRad 
  this.orbitTime = orbitTime 
  this.orbitInc = orbitInc 
  this.orbitPhs = orbitPhs

  this.rotTime = rotTime
  this.rotInc = rotInc
  this.rotPhs = rotPhs
  
  this.prcTime = prcTime
  this.prcPhs = prcPhs
  
  this.matrix = new T.Matrix4
}


Orbiter.prototype.solve = (function () {
  let pi = Math.PI,
      hpi = pi / 2,
      pi2 = pi * 2,
      rad = pi / 180,
      
      rot = new T.Euler(0, 0, 0, 'ZXY'),
      
      mat = new T.Matrix4,
      incMat = new T.Matrix4
  
  return function (t = 0) {
    let orbitPhase = (((t / this.orbitTime) + (this.orbitPhs * 360)) % 360) * rad
    
    //procession and facing
    rot.x = -hpi
    rot.y = this.prcTime? (((t / this.prcTime) + (this.prcPhs * 360)) % 360) * rad : 0
    rot.z = orbitPhase
    
    mat.makeRotationFromEuler(rot)
    
    
    //incl base
    rot.x = rot.y = rot.z = 0
    rot.x = this.rotInc * pi
    mat.multiply(incMat.makeRotationFromEuler(rot))
    
    
    //daily rotation
    rot.x = rot.y = rot.z = 0
    rot.y = this.rotTime? (((t / this.rotTime) + (this.rotPhs * 360)) % 360) * rad : 0
    mat.multiply(incMat.makeRotationFromEuler(rot))
    
    
    //orbital params
    rot.x = rot.y = rot.z = 0
    rot.x = this.orbitInc * pi + hpi
    
    mat.elements[12] = Math.cos(orbitPhase) * this.orbitRad
    mat.elements[13] = Math.sin(orbitPhase) * this.orbitRad
    
    return this.matrix.makeRotationFromEuler(rot).multiply(mat)
  }
})()


let sun = new T.Mesh(flatGeom('icosahedron', 1, 1), new T.MeshStandardMaterial({ emissive: 0xA0A000 })),
    planet1 = new T.Mesh(flatGeom('icosahedron', .5, 1), new T.MeshStandardMaterial({ color: 0xFFFFFF })),
    orbiter = new Orbiter, scl = new T.Vector3

scene.add(sun)
sun.add(planet1)
planet1.add(new T.AxisHelper(1))

orbiter.orbitRad = 2.56
orbiter.orbitTime = 10.7
orbiter.orbitInc = .25
orbiter.rotTime = .33
orbiter.rotInc = .12
orbiter.prcTime = 3

orbiter.solve().decompose(planet1.position, planet1.quaternion, scl)








/////////interface




let renderOrbit = (function () {
  let rot = new T.Quaternion, scl = new T.Vector3,

      steps = 16, step = 360 / steps,
      mesh = new T.Line(undefined, new THREE.LineBasicMaterial({ color : 0xff0000 })),
      process = function () {
        let geom = new T.Geometry

        for(let i = 0; i <= steps; i++) {
          let a = i * step * orbiter.orbitTime,
              vert = new T.Vector3

          orbiter.solve(a).decompose(vert, rot, scl)

          geom.vertices.push(vert)
        }
        
        mesh.geometry = geom
      }

  process()
  
  scene.add(mesh)
  
  return process
})()

let paused = false,
    now = 0,
    lastFrame = Date.now(),
    rad = 10,
    phs = 0

;(function animate () {
  requestAnimationFrame(animate)
  let time = Date.now(),
      delta = (time - lastFrame) / 10
  
  if(!paused) orbiter.solve(now += delta).decompose(planet1.position, planet1.quaternion, planet1.scale)
  
  phs = (phs + 0.005) % (Math.PI * 2)
  camera.position.x = planet1.position.x + Math.cos(phs) * rad
  camera.position.z = planet1.position.z + Math.sin(phs) * rad
  camera.position.y = planet1.position.y * 2
  camera.lookAt(sun.position)
  
  renderer.render(scene, camera)
  
  lastFrame = time
})()

let toolbar = document.createElement('div'),
    ranges = {
      orbitRad: [1,10],
      orbitTime: [.1, 30],
      orbitInc: [-1, 1],
      orbitPhs: [0, 1],
      rotTime: [0, 30],
      rotInc: [-1, 1],
      rotPhs: [0, 1],
      prcTime: [0, 30],
      prcPhs: [0, 1]
    }

for(let p in orbiter) {
  if(p == 'matrix' || p == 'solve') continue;
  
  let elem = toolbar.appendChild(document.createElement('nav')),
      title = elem.appendChild(document.createElement('h2')),
      range = elem.appendChild(document.createElement('input')),
      number = elem.appendChild(document.createElement('input'))
  
  title.innerHTML = p
  range.type = 'range'
  number.type = 'number'
  range.value = number.value = orbiter[p]
  range.min = number.min = ranges[p][0]
  range.max = number.max = ranges[p][1]
  range.step = number.step = .01
  
  range.addEventListener('input', () => {
    number.value = orbiter[p] = parseFloat(range.value)
    orbiter.solve(now).decompose(planet1.position, planet1.quaternion, planet1.scale)
    renderOrbit()
  })
  
  number.addEventListener('input', () => {
    range.value = orbiter[p] = parseFloat(number.value)
    orbiter.solve(now).decompose(planet1.position, planet1.quaternion, planet1.scale)
    renderOrbit()
  })
}

let buttons = toolbar.appendChild(document.createElement('nav')),
    pButton = buttons.appendChild(document.createElement('button'))

pButton.innerHTML = paused? 'play' : 'pause'

pButton.addEventListener('click', () => {
  paused = !paused
  
  if(paused) pButton.innerHTML = 'play'
  else pButton.innerHTML = 'pause'
})

let sButton = buttons.appendChild(document.createElement('button'))

sButton.innerHTML = 'stop'

sButton.addEventListener('click', () => {
  paused = true
  now = 0
  
  orbiter.solve(now).decompose(planet1.position, planet1.quaternion, planet1.scale)
  renderOrbit()
  pButton.innerHTML = 'play'
})


toolbar.id = 'toolbar'

document.body.appendChild(toolbar)