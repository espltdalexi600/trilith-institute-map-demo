// data
const poi = [
  {
    id: 1,
    title: "Amici Italian Café",
    buildingId: 3,
    type: "savor",
    position: "6.6 0 -7.1",
  },
  {
    id: 2,
    title: "Woodstone Bakery & Café",
    buildingId: 2,
    type: "savor",
    position: "0.1 0 -7.1",
  },
  {
    id: 3,
    title: "Honeysuckle Gelato",
    buildingId: 7,
    type: "savor",
    position: "-4.2 0 -4.0",
  },
  {
    id: 4,
    title: "Sensu Sushi Restaurant and Bar",
    buildingId: 7,
    type: "savor",
    position: "-3.1 0 -4.3",
  },
  {
    id: 5,
    title: "Prologue Dining & Drinks",
    buildingId: 4,
    type: "savor",
    position: "10.6 0 -3.0",
  },
  {
    id: 6,
    title: "Oliver's Twist Bar & View",
    buildingId: 4,
    type: "savor",
    position: "10.5 0 -3.5",
  },
  {
    id: 7,
    title: "Enzo",
    buildingId: 7,
    type: "savor",
    position: "4.9 0 -4.0",
  },
  {
    id: 8,
    title: "CT Cantina & Taqueria",
    buildingId: 2,
    type: "savor",
    position: "5.0 0 -7.3",
  },
  {
    id: 9,
    title: "Hero",
    buildingId: 5,
    type: "savor",
    position: "-9.7 0 -2.8",
  },
  {
    id: 10,
    title: "The Funky Shack Mercantile and Flower Market",
    buildingId: 2,
    type: "shop",
    position: "2 0 -7",
  },
  {
    id: 11,
    title: "Native Collective",
    buildingId: 7,
    type: "shop",
    position: "1 0 -1.3",
  },
  {
    id: 12,
    title: "Edwin Jarvis",
    buildingId: 6,
    type: "shop",
    position: "6.5 0 -14.9",
  },
  {
    id: 13,
    title: "Archer Paper Goods",
    buildingId: 7,
    type: "shop",
    position: "0.4 0 -1.3",
  },
  {
    id: 14,
    title: "Leyland Blue",
    buildingId: 3,
    type: "shop",
    position: "7.3 0 -7.1",
  },
  {
    id: 15,
    title: "180 Pure Home",
    buildingId: 2,
    type: "shop",
    position: "1.4 0 -7.0",
  },
  {
    id: 16,
    title: "Pet Wants",
    buildingId: 3,
    type: "shop",
    position: "6.9 0 -7.1",
  },
  {
    id: 17,
    title: "Nourish + Bloom Market",
    buildingId: 7,
    type: "shop",
    position: "0.7 0 -1.7",
  },
  {
    id: 18,
    title: "Roam at Trilith",
    buildingId: 5,
    type: "shop",
    position: "-11.7 0 -3.8",
  },
  {
    id: 19,
    title: "Fairway Social Trilith",
    buildingId: 2,
    type: "connect",
    position: "-3.2 0 -7.6",
  },
  {
    id: 20,
    title: "Passion City Church Trilith",
    buildingId: 1,
    type: "connect",
    position: "-42.9 0 3.5",
  },
  {
    id: 21,
    title: "Trilith Guesthouse",
    buildingId: 4,
    type: "connect",
    position: "10.9 0 -2.3",
  },
  {
    id: 22,
    title: "Piedmont Wellness Center",
    buildingId: 8,
    type: "connect",
    position: "-9.9 0 2.6",
  },
  {
    id: 23,
    title: "The Forest School",
    buildingId: 9,
    type: "connect",
    position: "-42.2 0 -10.9",
  },
  {
    id: 24,
    title: "Barleygarden",
    buildingId: 10,
    type: "connect",
    position: "-6.6 0 -4.3",
  },
  {
    id: 25,
    title: "Hop City Craft Beer and Wine",
    buildingId: 10,
    type: "connect",
    position: "-6.1 0 -3.9",
  },
  {
    id: 26,
    title: "Curator",
    buildingId: 10,
    type: "connect",
    position: "-6.3 0 -3.4",
  },
  {
    id: 27,
    title: "Shepperton",
    buildingId: 12,
    type: "connect",
    position: "-30.3 0 -0.7",
  },
];

const buildings = [
  {
    id: 1,
    color: { r: 0.66, g: 0.53, b: 0.53 },
    activeColor: { r: 0.47, g: 0.33, b: 0.29 },
    activeEmissive: { r: 0.47, g: 0.33, b: 0.29 },
  },
  {
    id: 2,
    color: { r: 0.66, g: 0.53, b: 0.53 },
    activeColor: { r: 0.47, g: 0.33, b: 0.29 },
    activeEmissive: { r: 0.47, g: 0.33, b: 0.29 },
  },
  {
    id: 3,
    color: { r: 0.66, g: 0.49, b: 0.63 },
    activeColor: { r: 0.55, g: 0.45, b: 0.54 },
    activeEmissive: { r: 0.55, g: 0.45, b: 0.54 },
  },
  {
    id: 4,
    color: { r: 0.66, g: 0.49, b: 0.63 },
    activeColor: { r: 0.55, g: 0.45, b: 0.54 },
    activeEmissive: { r: 0.55, g: 0.45, b: 0.54 },
  },
  {
    id: 5,
    color: { r: 0.76, g: 0.6, b: 0.6 },
    activeColor: { r: 0.88, g: 0.71, b: 0.71 },
    activeEmissive: { r: 0.88, g: 0.71, b: 0.71 },
  },
  {
    id: 6,
    color: { r: 0.76, g: 0.6, b: 0.6 },
    activeColor: { r: 0.88, g: 0.71, b: 0.71 },
    activeEmissive: { r: 0.88, g: 0.71, b: 0.71 },
  },
  {
    id: 7,
    color: { r: 0.76, g: 0.6, b: 0.6 },
    activeColor: { r: 0.88, g: 0.71, b: 0.71 },
    activeEmissive: { r: 0.88, g: 0.71, b: 0.71 },
  },
  {
    id: 8,
    color: { r: 0.66, g: 0.53, b: 0.53 },
    activeColor: { r: 0.47, g: 0.33, b: 0.29 },
    activeEmissive: { r: 0.47, g: 0.33, b: 0.29 },
  },
  {
    id: 9,
    color: { r: 0.66, g: 0.49, b: 0.63 },
    activeColor: { r: 0.55, g: 0.45, b: 0.54 },
    activeEmissive: { r: 0.55, g: 0.45, b: 0.54 },
  },
  {
    id: 10,
    color: { r: 0.76, g: 0.6, b: 0.6 },
    activeColor: { r: 0.88, g: 0.71, b: 0.71 },
    activeEmissive: { r: 0.88, g: 0.71, b: 0.71 },
  },
  // {
  //   id: 11,
  //   color: { r: 0.66, g: 0.53, b: 0.53 },
  //   activeColor: { r: 0.47, g: 0.33, b: 0.29 },
  //   activeEmissive: { r: 0.47, g: 0.33, b: 0.29 },
  // },
  {
    id: 12,
    color: { r: 0.66, g: 0.49, b: 0.63 },
    activeColor: { r: 0.55, g: 0.45, b: 0.54 },
    activeEmissive: { r: 0.55, g: 0.45, b: 0.54 },
  },
];

// register AFRAME components
AFRAME.registerComponent("hover-control", {
  schema: {
    relatedPoiIds: { default: [] },
    activeColor: { default: [0.79, 1, 0] },
    activeEmissive: { default: [0.28, 0.35, 0.02] },
  },
  init() {
    this.onMouseEnter = this.onMouseEnter.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);
    this.onModelLoaded = this.onModelLoaded.bind(this);

    const { relatedPoiIds } = this.data;

    this.relatedPoi = relatedPoiIds.map((id) => document.getElementById(id));
    this.alpha = 0.1;

    const mesh = this.el.getObject3D("mesh");
    if (mesh) {
      this.onModelLoaded();
    } else {
      this.el.addEventListener("model-loaded", this.onModelLoaded);
    }
  },
  remove() {
    this.el.removeEventListener("model-loaded", this.onModelLoaded);
    this.el.removeEventListener("mouseenter", this.onMouseEnter);
    this.el.removeEventListener("mouseleave", this.onMouseLeave);
  },
  tick() {
    if (
      this.materialToPaint &&
      this.fromColor &&
      this.toColor &&
      this.alpha < 1
    ) {
      this.materialToPaint.color.lerpColors(
        this.fromColor,
        this.toColor,
        this.alpha
      );
      this.materialToPaint.emissive.lerpColors(
        this.fromEmissive,
        this.toEmissive,
        this.alpha
      );
      this.alpha += 0.1;
    }
  },
  toggleRelatedPoi(show = true) {
    this.relatedPoi.forEach((item) => {
      if (item) {
        item.style.opacity = show ? "1" : "0";
        item.style.visibility = show ? "visible" : "hidden";
      }
    });
  },
  onMouseEnter() {
    clearTimeout(this.timeoutId);

    const { activeColor, activeEmissive } = this.data;

    if (this.alpha >= 1) this.alpha = 0.1;
    this.fromColor = this.materialToPaint.color.clone();
    this.toColor = new THREE.Color(
      activeColor[0],
      activeColor[1],
      activeColor[2]
    );

    this.fromEmissive = this.materialToPaint.emissive.clone();
    this.toEmissive = new THREE.Color(
      activeEmissive[0],
      activeEmissive[1],
      activeEmissive[2]
    );

    this.toggleRelatedPoi();
  },
  onMouseLeave() {
    this.timeoutId = setTimeout(() => {
      if (this.alpha >= 1) this.alpha = 0.1;

      this.fromColor = this.materialToPaint.color.clone();
      this.toColor = this.initialColor;

      this.fromEmissive = this.materialToPaint.emissive.clone();
      this.toEmissive = this.initialEmissive;

      this.toggleRelatedPoi(false);
    }, 1000);
  },
  onModelLoaded() {
    setTimeout(() => {
      const mesh = this.el.getObject3D("mesh");
      if (!mesh) return;
      mesh.traverse((node) => {
        if (!node.isMesh) return;

        const material = node.material;

        if (material && material.name.includes("color")) {
          this.materialToPaint = material;
          this.initialColor = this.materialToPaint.color.clone();
          this.initialEmissive = this.materialToPaint.emissive.clone();
        }
      });

      if (this.materialToPaint) {
        this.el.addEventListener("mouseenter", this.onMouseEnter);
        this.el.addEventListener("mouseleave", this.onMouseLeave);
      }
    }, 0);
  },
});

AFRAME.registerComponent("move-poi", {
  schema: {
    targetId: { default: "" },
    hidden: { default: true },
  },
  init() {
    const { targetId } = this.data;

    this.targetEl = document.getElementById(targetId);
    if (!this.targetEl) {
      throw new Error(`[move-poi] Couldn't find el with id '${targetId}'`);
    }

    this.canvasEl = this.el.sceneEl.renderer.domElement;
    this.camera = this.el.sceneEl.camera;
    this.worldPosition = new THREE.Vector3();
  },
  tick() {
    this.el.object3D.getWorldPosition(this.worldPosition);

    const screenPosition = this.worldPosition.clone().project(this.camera);

    const x = ((screenPosition.x + 1) / 2) * this.canvasEl.clientWidth;
    const y = ((-screenPosition.y + 1) / 2) * this.canvasEl.clientHeight;

    this.targetEl.style.transform = `translate(${x}px, ${y}px)`;
  },
});

AFRAME.registerComponent("move-to-target", {
  schema: {
    targetId: { default: "" },
    debug: { default: false },
    target: { default: { x: 0, y: 0, z: 0 } },
    initialPosition: { default: { x: 0, y: 3.8, z: 1.5 } },
  },
  init() {
    const { targetId } = this.data;

    this.targetEl = document.getElementById(targetId);
    if (!this.targetEl) {
      throw new Error(
        `[move-to-target] Couldn't find el with id '${targetId}'`
      );
    }

    this.scene = this.el.sceneEl.object3D;
    this.camera = this.el.getObject3D("camera");
    this.targetPosition = new THREE.Vector3();
    this.targetEl.object3D.getWorldPosition(this.targetPosition);

    const curve = this.buildCurve(
      this.camera.position,
      this.targetPosition,
      1,
      1
    );

    this.el.pause();
    this.moveCamera({ path: curve, target: this.targetPosition });
  },
  remove() {
    this.moveCameraToDefault();
  },
  buildCurve(startPos, endPos, offsetY = 0, radius = 0) {
    const { debug } = this.data;
    const startPoint = new THREE.Vector3(startPos.x, startPos.y, startPos.z);
    const v1 = this.getControlPoint(startPos, endPos, 1);
    const endPoint = new THREE.Vector3(endPos.x, endPos.y + offsetY, endPos.z);

    const ort = new THREE.Vector2(
      startPos.x - endPoint.x,
      startPos.z - endPoint.z
    );

    ort.divideScalar(ort.length());

    endPoint.set(
      endPoint.x + ort.x * radius,
      endPoint.y,
      endPoint.z + ort.y * radius
    );

    const curve = new THREE.QuadraticBezierCurve3(startPoint, v1, endPoint);

    if (debug) {
      const points = curve.getPoints(30);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const curveObject = new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({
          color: 0xff0000,
          transparent: true,
          opacity: 1,
        })
      );
      curveObject.name = "debug_line";
      this.scene.add(curveObject);
    }

    return curve;
  },
  moveCamera({ path, target, onComplete }) {
    const self = this;
    const curveLength = path.getLength();
    const proxy = { value: 0 };
    const q1 = new THREE.Quaternion().copy(self.camera.quaternion);
    const endPos = path.getPointAt(1);
    const tempObject = new THREE.Object3D();
    tempObject.position.copy(self.camera.position);
    tempObject.quaternion.copy(self.camera.quaternion);
    self.camera.position.copy(endPos);
    self.camera.lookAt(target);
    const q2_precalc = new THREE.Quaternion().copy(self.camera.quaternion);
    self.camera.position.copy(tempObject.position);
    self.camera.quaternion.copy(tempObject.quaternion);

    this.tween && this.tween.kill();
    this.tween = gsap.to(proxy, {
      duration: curveLength / 2,
      value: 1,
      ease: Power1.easeInOut,
      onUpdate: function (camera) {
        const pos = path.getPointAt(proxy.value);
        camera.position.copy(pos);
        self.camera.lookAt(target);
        const q2_onupdate = new THREE.Quaternion().copy(self.camera.quaternion);
        const q2 = new THREE.Quaternion().copy(q2_precalc);
        q2.slerp(q2_onupdate, proxy.value * proxy.value * proxy.value);

        camera.quaternion.slerpQuaternions(q1, q2, proxy.value);
      },
      onUpdateParams: [self.camera],
      onComplete,
    });
  },
  moveCameraToDefault() {
    const { target, initialPosition } = this.data;

    const curve = this.buildCurve(this.camera.position, initialPosition);

    this.moveCamera({
      path: curve,
      target: new THREE.Vector3(target.x, target.y, target.z),
      onComplete: () => {
        this.el.play();
      },
    });
  },
  shortestAngle(start, end) {
    return Math.atan2(Math.sin(end - start), Math.cos(end - start));
  },
  getControlPoint(start, end, factor) {
    const startSpherical = new THREE.Spherical().setFromVector3(start);
    const endSpherical = new THREE.Spherical().setFromVector3(end);
    const midRadius = (startSpherical.radius + endSpherical.radius) / 2;
    const midPhi =
      startSpherical.phi +
      this.shortestAngle(endSpherical.phi, startSpherical.phi) / 2;
    const midTheta = (startSpherical.theta + endSpherical.theta) / 2;
    const midSpherical = new THREE.Spherical(midRadius, midPhi, midTheta);
    midSpherical.radius *= factor;
    return new THREE.Vector3().setFromSpherical(midSpherical);
  },
});

class MapController {
  static async loadTweakpane() {
    const { Pane } = await import(
      "https://unpkg.com/tweakpane@4.0.5/dist/tweakpane.min.js"
    );
    return Pane;
  }

  static waitForComponentInit(el, name, callback) {
    if (el.components[name]) {
      callback();
    } else {
      el.addEventListener("componentinitialized", ({ detail }) => {
        if (detail.name === name) {
          callback();
        }
      });
    }
  }

  _options = {
    sceneEl: document.getElementById("scene"),
    cameraEl: document.getElementById("camera"),
    mapEl: document.getElementById("map"),
    // container for 2D POI
    poiWrapper: document.getElementById("poi-wrapper"),
    hemisphereLightEl: document.getElementById("hemisphere-light"),
    directionalLightEl: document.getElementById("directional-light"),
    poi: [],
    prefix: "",
    debug: false,
    onClickPoi: undefined,
  };
  _poiElems = [];
  _debugPanel;
  _poiFolder;
  _hemLightFolder;
  _dirLightFolder;
  _skyFolder;
  _showPoiAnchors = false;

  constructor(options = {}) {
    Object.assign(this._options, options);
  }

  async init() {
    if (this._options.debug) {
      const Pane = await MapController.loadTweakpane();
      this._debugPanel = new Pane({ title: "Settings", expanded: false });
      this._poiFolder = this._debugPanel.addFolder({
        title: "POI",
        expanded: false,
      });
      this._poiFolder
        .addBinding(this, "_showPoiAnchors")
        .on("change", ({ value }) => {
          this._showPoiAnchors = value;
          const poiAnchors = document.querySelectorAll(
            `[id^=${this._options.prefix}poi-anchor-]`
          );
          poiAnchors.forEach((item) =>
            item.setAttribute("visible", `${this._showPoiAnchors}`)
          );
        });
      this._hemLightFolder = this._debugPanel.addFolder({
        title: "Hemisphere Light",
        expanded: false,
      });
      this._dirLightFolder = this._debugPanel.addFolder({
        title: "Directional Light",
        expanded: false,
      });
      this._materialsFolder = this._debugPanel.addFolder({
        title: "Materials",
        expanded: false,
      });
    }

    this._options.mapEl.addEventListener("model-loaded", (event) => {
      const materials = {};

      event.detail.model.traverse((node) => {
        if (!node.isMesh) return;

        materials[node.material.name] = node.material;
      });

      // set defaults
      if (event.target.id.includes("map")) {
        if (materials["water"])
          materials["water"].color = new THREE.Color(0.24, 0.74, 0.6);
        if (materials["green 1"])
          materials["green 1"].color = new THREE.Color(0.03, 0.12, 0.13); // {r: 0.03, g: 0.12, b: 0.13}
        if (materials["green 2"])
          materials["green 2"].color = new THREE.Color(0.09, 0.22, 0.23); // {r: 0.09, g: 0.22, b: 0.23}
        if (materials["green 3"])
          materials["green 3"].color = new THREE.Color(0.38, 0.69, 0.6); // {r: 0.38, g: 0.69, b: 0.60}
        if (materials["white"])
          materials["white"].color = new THREE.Color(0.76, 0.74, 0.69);
        if (materials["asphalt"])
          materials["asphalt"].color = new THREE.Color(0.04, 0.04, 0.04); // {r: 0.04, g: 0.04, b: 0.04}
        if (materials["ground"])
          materials["ground"].color = new THREE.Color(0.01, 0.01, 0.01); // {r: 0.01, g: 0.01, b: 0.01}
        if (materials["houses_1"])
          materials["houses_1"].color = new THREE.Color(0.13, 0.34, 0.35); // {r: 0.13, g: 0.34, b: 0.35}
        if (materials["houses_2"])
          materials["houses_2"].color = new THREE.Color(0.04, 0.14, 0.15); // {r: 0.04, g: 0.14, b: 0.15}
      } else if (event.target.id.includes("building")) {
        const id = Number(event.target.dataset.id);
        const building = buildings.find((item) => item.id === id);
        const material =
          materials["color 1"] || materials["color 2"] || materials["color 3"];
        if (!material) return;

        const color = building?.color || { r: 0.66, g: 0.53, b: 0.53 };

        material.color = new THREE.Color(color.r, color.g, color.b);
      }

      if (this._options.debug) {
        const modelFolder = this._materialsFolder.addFolder({
          title: event.target.id,
          expanded: false,
        });

        Object.keys(materials).forEach((key) => {
          const materialFolder = modelFolder.addFolder({
            title: key,
            expanded: false,
          });
          materialFolder.addBinding(materials[key], "color", {
            color: { type: "float" },
          });

          if (event.target.id.includes("building") && key.includes("color")) {
            const id = Number(event.target.dataset.id);
            const building = buildings.find((item) => item.id === id);

            const options = {
              activeColor: building?.activeColor || { r: 0.79, g: 1, b: 0 },
              activeEmissive: building?.activeEmissive || {
                r: 0.28,
                g: 0.35,
                b: 0.02,
              },
            };

            materialFolder
              .addBinding(options, "activeColor", {
                color: { type: "float" },
              })
              .on("change", ({ value }) => {
                document
                  .getElementById(event.target.id)
                  ?.setAttribute(
                    "hover-control",
                    `activeColor: ${value.r}, ${value.g}, ${value.b};`
                  );
              });

            materialFolder
              .addBinding(options, "activeEmissive", {
                color: { type: "float" },
              })
              .on("change", ({ value }) => {
                document
                  .getElementById(event.target.id)
                  ?.setAttribute(
                    "hover-control",
                    `activeEmissive: ${value.r}, ${value.g}, ${value.b};`
                  );
              });
          }
        });
      }
    });

    this._renderBuildings();
    this._renderPoi();
    this._configureLights();
    this._configureSky();
  }

  filterPoiByType(type) {
    if (type === "all") {
      this._poiElems.forEach((item) => (item.style.display = ""));
    } else {
      this._poiElems.forEach((item) => {
        item.style.display = item.dataset.type === type ? "" : "none";
      });
    }
  }

  moveCameraToDefault() {
    this._options.cameraEl.removeAttribute("move-to-target");
  }

  _renderBuildings() {
    const buildingIds = Array.from(
      new Set(this._options.poi.map(({ buildingId }) => buildingId))
    );
    buildingIds.forEach((id) => {
      const relatedPoiIds = poi
        .filter(({ buildingId }) => buildingId === id)
        .map(({ id }) => id);
      const relatedPoiIdsStr = relatedPoiIds
        .map((id) => `${this._options.prefix}poi-${id}`)
        .join(", ");
      const building = buildings.find((item) => item.id === id);
      const activeColor = building?.activeColor || { r: 0.79, g: 1, b: 0 };
      const activeColorStr = `${activeColor.r}, ${activeColor.b}, ${activeColor.g}`;
      const activeEmissive = building?.activeEmissive || {
        r: 0.79,
        g: 1,
        b: 0,
      };
      const activeEmissiveStr = `${activeEmissive.r}, ${activeEmissive.b}, ${activeEmissive.g}`;

      this._options.mapEl.insertAdjacentHTML(
        "beforeend",
        `<a-entity 
					id="${this._options.prefix}building-${id}" 
					class="cantap" 
					gltf-model="#${this._options.prefix}building-asset-${id}" 
					hover-control="
            relatedPoiIds: ${relatedPoiIdsStr}; 
            activeColor: ${activeColorStr};
            activeEmissive: ${activeEmissiveStr};
          "
          data-id="${id}"
				></a-entity>`
      );
    });
  }

  _renderPoi() {
    const domParser = new DOMParser();
    this._options.poi.forEach((item) => {
      const { id, title, position, type } = item;
      const poiEl = domParser
        .parseFromString(
          `<div 
					id="${this._options.prefix}poi-${id}" 
					class="poi" 
					data-label="#${id}"
					data-type="${type}"
				></div>`,
          "text/html"
        )
        .getElementById(`${this._options.prefix}poi-${id}`);
      this._poiElems.push(poiEl);

      poiEl.addEventListener("wheel", (event) => {
        event.preventDefault();
      });

      poiEl.addEventListener("click", () => {
        this._options.cameraEl.setAttribute("move-to-target", {
          targetId: `${this._options.prefix}poi-anchor-${id}`,
          debug: this._options.debug,
        });
        this._options.onClickPoi && this._options.onClickPoi(item);
      });
      this._options.poiWrapper.append(poiEl);

      this._options.mapEl.insertAdjacentHTML(
        "beforeend",
        `<a-cylinder 
					id="${this._options.prefix}poi-anchor-${id}" 
					position="${position}" 
					class="cantap" 
					height="5" 
					radius="0.1" 
					color="red"
					visible="${this._showPoiAnchors}"
					move-poi="targetId: ${this._options.prefix}poi-${id};"
				></a-cylinder>`
      );

      if (this._options.debug) {
        const folder = this._poiFolder.addFolder({ title, expanded: false });
        const poiAnchorEl = document.getElementById(
          `${this._options.prefix}poi-anchor-${id}`
        );
        MapController.waitForComponentInit(poiAnchorEl, "position", () => {
          folder.addBinding(poiAnchorEl.object3D, "position", { step: 0.1 });
        });
      }
    });
  }

  _configureLights() {
    MapController.waitForComponentInit(
      this._options.directionalLightEl,
      "light",
      () => {
        const light = this._options.directionalLightEl.getObject3D("light");
        light.shadow.normalBias = 0.035;
        light.shadow.intensity = 1.5;
      }
    );

    if (this._options.debug) {
      MapController.waitForComponentInit(
        this._options.hemisphereLightEl,
        "position",
        () => {
          this._hemLightFolder.addBinding(
            this._options.hemisphereLightEl.object3D,
            "position",
            { step: 0.1 }
          );
        }
      );

      MapController.waitForComponentInit(
        this._options.directionalLightEl,
        "position",
        () => {
          this._dirLightFolder.addBinding(
            this._options.directionalLightEl.object3D,
            "position",
            { step: 0.1 }
          );
        }
      );

      MapController.waitForComponentInit(
        this._options.hemisphereLightEl,
        "light",
        () => {
          const light = this._options.hemisphereLightEl.getObject3D("light");
          this._hemLightFolder.addBinding(light, "intensity", { step: 0.1 });
          this._hemLightFolder.addBinding(light, "color", {
            color: { type: "float" },
          });
          this._hemLightFolder.addBinding(light, "groundColor", {
            color: { type: "float" },
          });
        }
      );

      MapController.waitForComponentInit(
        this._options.directionalLightEl,
        "light",
        () => {
          const light = this._options.directionalLightEl.getObject3D("light");
          this._dirLightFolder.addBinding(light, "intensity", { step: 0.1 });
          this._dirLightFolder.addBinding(light, "color", {
            color: { type: "float" },
          });

          const shadowFolder = this._dirLightFolder.addFolder({
            title: "Shadow",
            expanded: false,
          });
          shadowFolder.addBinding(light.shadow, "intensity", { step: 0.1 });
          shadowFolder.addBinding(light.shadow, "radius", { step: 0.1 });
          shadowFolder.addBinding(light.shadow, "bias", { step: 0.00001 });
          shadowFolder.addBinding(light.shadow, "normalBias", { step: 0.001 });
          shadowFolder
            .addBinding(light.shadow.camera, "bottom", { step: 1 })
            .on("change", () => {
              light.shadow.camera.updateProjectionMatrix();
            });
          shadowFolder
            .addBinding(light.shadow.camera, "far", { step: 1 })
            .on("change", () => {
              light.shadow.camera.updateProjectionMatrix();
            });
          shadowFolder
            .addBinding(light.shadow.camera, "left", { step: 1 })
            .on("change", () => {
              light.shadow.camera.updateProjectionMatrix();
            });
          shadowFolder
            .addBinding(light.shadow.camera, "right", { step: 1 })
            .on("change", () => {
              light.shadow.camera.updateProjectionMatrix();
            });
        }
      );
    }
  }

  _configureSky() {
    MapController.waitForComponentInit(
      this._options.sceneEl,
      "environment",
      () => {
        const skyEl = this._options.sceneEl.querySelector("a-sky");
        if (!skyEl) return;

        if (this._options.debug) {
          this._skyFolder = this._debugPanel.addFolder({
            title: "Sky",
            expanded: false,
          });
        }

        MapController.waitForComponentInit(skyEl, "material", () => {
          setTimeout(() => {
            skyEl.object3D.traverse((node) => {
              if (!node.isMesh) return;

              const { topColor, bottomColor } = node.material.uniforms;

              // {r: 0.67, g: 0.93, b: 0.92}
              topColor.value.x = 0.67;
              topColor.value.y = 0.93;
              topColor.value.z = 0.92;

              // {r: 0.04, g: 0.38, b: 0.36}
              bottomColor.value.x = 0.04;
              bottomColor.value.y = 0.38;
              bottomColor.value.z = 0.36;

              const colors = {
                topColor: new THREE.Color(
                  topColor.value.x,
                  topColor.value.y,
                  topColor.value.z
                ),
                bottomColor: new THREE.Color(
                  bottomColor.value.x,
                  bottomColor.value.y,
                  bottomColor.value.z
                ),
              };

              if (this._options.debug) {
                this._skyFolder
                  .addBinding(colors, "topColor", {
                    color: { type: "float" },
                  })
                  .on("change", ({ value }) => {
                    topColor.value.x = value.r;
                    topColor.value.y = value.b;
                    topColor.value.z = value.g;
                  });

                this._skyFolder
                  .addBinding(colors, "bottomColor", {
                    color: { type: "float" },
                  })
                  .on("change", ({ value }) => {
                    bottomColor.value.x = value.r;
                    bottomColor.value.y = value.b;
                    bottomColor.value.z = value.g;
                  });
              }
            });
          }, 0);
        });
      }
    );
  }
}

const mapController = new MapController({
  poi,
  debug: window.location.hash === "#debug",
  onClickPoi: (item) => console.log(item),
});
mapController.init();

const poiFilter = document.getElementById("poi-filter");
poiFilter.addEventListener("change", (event) => {
  mapController.filterPoiByType(event.target.value);
});

const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", () => {
  mapController.moveCameraToDefault();
});
