"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  useGLTF,
} from "@react-three/drei";
import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Compass, RotateCw, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

// Same self-hosted HDR the hero uses — soft interior reflections without a blocking CDN fetch.
const ENV_URL = "/hdri/potsdamer_platz_1k.hdr";

type ModelViewerProps = {
  /** URL of the .glb/.gltf to load. */
  src: string;
  /** Slowly spin the camera until the user interacts. */
  autoRotate?: boolean;
  /** Allow scroll-to-zoom. */
  enableZoom?: boolean;
  className?: string;
};

function Model({ src }: { src: string }) {
  const { scene } = useGLTF(src);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((mat) => {
              mat.side = THREE.DoubleSide;
            });
          } else {
            mesh.material.side = THREE.DoubleSide;
          }
        }
      }
    });
  }, [scene]);

  return (
    <primitive
      object={scene}
      position={[0, -1.05, 0]}
      rotation={[0, Math.PI / 2, 0]}
    />
  );
}

/**
 * Google Maps Street View style 360° Look-Around Controller.
 * Positions camera in the center of the room and allows 360° pan in all directions.
 */
function GoogleMaps360Controls({
  isAutoRotate,
  zoomLevel,
}: {
  isAutoRotate: boolean;
  zoomLevel: number;
}) {
  const { camera, gl } = useThree();
  const isDragging = useRef(false);
  const prevMouse = useRef({ x: 0, y: 0 });
  const lon = useRef(15); // Horizontal degrees
  const lat = useRef(0);  // Vertical pitch degrees
  const targetLon = useRef(15);
  const targetLat = useRef(0);
  const targetFov = useRef(72);

  useEffect(() => {
    targetFov.current = 72 - (zoomLevel - 1) * 20;
  }, [zoomLevel]);

  useEffect(() => {
    const canvas = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      prevMouse.current = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - prevMouse.current.x;
      const dy = e.clientY - prevMouse.current.y;

      // Sensitivity tuned for smooth Google Maps feel
      targetLon.current -= dx * 0.16;
      targetLat.current += dy * 0.14;
      targetLat.current = Math.max(-75, Math.min(75, targetLat.current));

      prevMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging.current = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const onWheel = (e: WheelEvent) => {
      // Zoom with wheel
      e.preventDefault();
      targetFov.current = Math.max(38, Math.min(88, targetFov.current + e.deltaY * 0.05));
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, [gl]);

  useFrame((_, delta) => {
    if (isAutoRotate && !isDragging.current) {
      targetLon.current += 10 * delta;
    }

    // Smooth inertia / damping
    lon.current += (targetLon.current - lon.current) * 0.12;
    lat.current += (targetLat.current - lat.current) * 0.12;

    const phi = THREE.MathUtils.degToRad(90 - lat.current);
    const theta = THREE.MathUtils.degToRad(lon.current);

    const lookTarget = new THREE.Vector3(
      100 * Math.sin(phi) * Math.cos(theta),
      100 * Math.cos(phi),
      100 * Math.sin(phi) * Math.sin(theta)
    );

    // Fixed standing eye-level position right in the center of the room
    camera.position.set(0, 0.2, 0.05);
    camera.lookAt(lookTarget.add(camera.position));

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov += (targetFov.current - camera.fov) * 0.12;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

function Loader() {
  return (
    <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
      Loading 360° interior…
    </div>
  );
}

function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
      3D preview unavailable — enable hardware acceleration in your browser
      settings to explore this render in 3D.
    </div>
  );
}

/** Detects whether the browser can create a WebGL context. */
function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/** Keeps a renderer crash from taking down the surrounding page. */
class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

export function ModelViewer({
  src,
  autoRotate = false,
  className,
}: ModelViewerProps) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [isRotating, setIsRotating] = useState(autoRotate);
  const [zoomLevel, setZoomLevel] = useState(1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => setSupported(hasWebGL()), []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [supported]);

  const toggleFullscreen = useCallback(() => {
    if (!wrapRef.current) return;
    if (!document.fullscreenElement) {
      wrapRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  if (supported === null) return null;
  if (!supported) return <Fallback />;

  return (
    <WebGLErrorBoundary>
      <div ref={wrapRef} className={`relative cursor-grab active:cursor-grabbing select-none ${className || ""}`}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={active ? "always" : "never"}
          shadows
          gl={{ antialias: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0.2, 0.05], fov: 72, near: 0.05, far: 100 }}
          className="h-full w-full"
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
          }}
        >
          <ambientLight intensity={1.1 * Math.PI} />
          <directionalLight position={[4, 8, 3]} intensity={0.8} />
          <directionalLight position={[-4, 6, -3]} intensity={0.5} />
          <Suspense fallback={null}>
            <Environment files={ENV_URL} background blur={0.06} />
            <Model src={src} />
            <ContactShadows
              position={[0, -1.05, 0]}
              opacity={0.5}
              scale={14}
              blur={2.0}
              far={4}
            />
          </Suspense>
          <GoogleMaps360Controls
            isAutoRotate={isRotating}
            zoomLevel={zoomLevel}
          />
        </Canvas>

        {/* 360 View Controls Toolbar */}
        <div className="absolute right-6 top-6 flex flex-col gap-2 z-20">
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.min(2, z + 0.3))}
            className="flex size-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-md backdrop-blur hover:bg-ivory transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.max(0.5, z - 0.3))}
            className="flex size-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-md backdrop-blur hover:bg-ivory transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsRotating((r) => !r)}
            className={`flex size-10 items-center justify-center rounded-full shadow-md backdrop-blur transition-colors ${
              isRotating ? "bg-accent text-ivory" : "bg-ivory/90 text-charcoal hover:bg-ivory"
            }`}
            title={isRotating ? "Stop 360 Spin" : "Auto 360 Spin"}
          >
            <RotateCw className="size-4" />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex size-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-md backdrop-blur hover:bg-ivory transition-colors"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="size-4" />
          </button>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
