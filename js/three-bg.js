(() => {
  const canvas = document.querySelector('#neural-canvas');
  if (!canvas || !window.THREE || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
    camera.position.z = 7.8;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .92;

    scene.add(new THREE.AmbientLight(0xffffff, .62));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xc9ed58, 1.9, 12);
    rimLight.position.set(-3, -1, 3);
    scene.add(rimLight);

    const root = new THREE.Group();
    const globe = new THREE.Group();
    const orbitGroup = new THREE.Group();
    root.add(globe, orbitGroup);
    scene.add(root);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.62, 4),
      new THREE.MeshPhysicalMaterial({
        color: 0x0f442d,
        emissive: 0x0b3020,
        emissiveIntensity: .12,
        metalness: .62,
        roughness: .3,
        clearcoat: .9,
        clearcoatRoughness: .18,
        transparent: true,
        opacity: .78,
        depthWrite: false
      })
    );
    globe.add(shell);

    const wireframe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.69, 2),
      new THREE.MeshBasicMaterial({ color: 0x123d29, wireframe: true, transparent: true, opacity: .92 })
    );
    globe.add(wireframe);

    const nodes = [];
    const nodeCount = 156;
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = Math.PI * (3 - Math.sqrt(5)) * i;
      nodes.push(new THREE.Vector3(Math.cos(angle) * radius * 1.62, y * 1.62, Math.sin(angle) * radius * 1.62));
    }

    const connections = [];
    nodes.forEach((point, index) => {
      for (let next = index + 1; next < nodes.length; next++) {
        if (point.distanceTo(nodes[next]) < .58) connections.push(...point.toArray(), ...nodes[next].toArray());
      }
    });
    const networkGeometry = new THREE.BufferGeometry();
    networkGeometry.setAttribute('position', new THREE.Float32BufferAttribute(connections, 3));
    globe.add(new THREE.LineSegments(
      networkGeometry,
      new THREE.LineBasicMaterial({ color: 0x245d36, transparent: true, opacity: .94 })
    ));

    const nodeGeometry = new THREE.BufferGeometry().setFromPoints(nodes);
    const nodeCloud = new THREE.Points(
      nodeGeometry,
      new THREE.PointsMaterial({ color: 0xc9f45d, size: .068, transparent: true, opacity: .98, sizeAttenuation: true })
    );
    globe.add(nodeCloud);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(.55, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x174b32,
        emissive: 0x5c8d2c,
        emissiveIntensity: .32,
        metalness: .64,
        roughness: .2,
        clearcoat: 1
      })
    );
    globe.add(core);
    const coreLight = new THREE.Mesh(
      new THREE.SphereGeometry(.19, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xe5ff87 })
    );
    globe.add(coreLight);

    const ringMaterials = [
      new THREE.MeshBasicMaterial({ color: 0x123d29, transparent: true, opacity: .92 }),
      new THREE.MeshBasicMaterial({ color: 0xb7d847, transparent: true, opacity: .98 }),
      new THREE.MeshBasicMaterial({ color: 0x3b7440, transparent: true, opacity: .76 })
    ];
    const rings = [
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(2.05, .014, 8, 180), ringMaterials[0]), rotation: [.92, .18, .24], speed: .18 },
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(2.28, .009, 8, 180), ringMaterials[1]), rotation: [1.32, .62, -.32], speed: -.13 },
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(2.42, .008, 8, 180), ringMaterials[2]), rotation: [.42, -.58, .48], speed: .1 }
    ];
    rings.forEach(({ mesh, rotation }) => {
      mesh.rotation.set(...rotation);
      orbitGroup.add(mesh);
    });

    const orbiters = [
      { radius: 2.05, speed: .75, offset: 0, tilt: .92, size: .075, color: 0xdfff70 },
      { radius: 2.28, speed: -.58, offset: 2.1, tilt: 1.32, size: .052, color: 0x1d5b3e },
      { radius: 2.42, speed: .43, offset: 4.2, tilt: .42, size: .06, color: 0x9bc843 }
    ].map(orbiter => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(orbiter.size, 16, 16),
        new THREE.MeshBasicMaterial({ color: orbiter.color })
      );
      orbitGroup.add(mesh);
      return { ...orbiter, mesh };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 650 ? 7.1 : 7.8;
      camera.updateProjectionMatrix();
      root.position.set(width < 650 ? .62 : 3.1, width < 650 ? .35 : 0, 0);
      root.scale.setScalar(width < 650 ? .52 : 1);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let pointerX = 0;
    let pointerY = 0;
    canvas.addEventListener('pointermove', event => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * .3;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * .22;
    }, { passive: true });

    const clock = new THREE.Clock();
    const animate = () => {
      const time = clock.getElapsedTime();
      root.rotation.x += (pointerY - root.rotation.x) * .018;
      root.rotation.z += (pointerX - root.rotation.z) * .018;
      globe.rotation.y = time * .16;
      globe.rotation.x = Math.sin(time * .32) * .08;
      core.rotation.set(time * .34, time * .48, time * .2);
      const pulse = 1 + Math.sin(time * 2.1) * .035;
      core.scale.setScalar(pulse);
      nodeCloud.material.opacity = .78 + (Math.sin(time * 2.6) + 1) * .1;
      rings.forEach(({ mesh, speed }, index) => {
        mesh.rotation.z += speed * .003;
        mesh.rotation.x += (index % 2 ? -1 : 1) * .001;
      });
      orbiters.forEach(({ mesh, radius, speed, offset, tilt }) => {
        const angle = time * speed + offset;
        mesh.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * Math.cos(tilt),
          Math.sin(angle) * radius * Math.sin(tilt)
        );
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();
  } catch (error) {
    canvas.style.display = 'none';
    console.error('Three.js background could not be initialized:', error);
  }
})();
