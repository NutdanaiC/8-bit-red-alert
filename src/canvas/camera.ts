export interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export function createCamera(): Camera {
  return { x: 0, y: -50, zoom: 1 };
}

export function panCamera(camera: Camera, dx: number, dy: number): Camera {
  return { ...camera, x: camera.x + dx, y: camera.y + dy };
}

export function zoomCamera(camera: Camera, delta: number): Camera {
  const newZoom = Math.max(0.5, Math.min(2, camera.zoom + delta));
  return { ...camera, zoom: newZoom };
}
