import {
  Camera,
  Mesh,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  type WebGLRenderer,
  type WebGLRenderTarget,
} from "three";
import { SCREEN_VERTEX } from "./shaders.ts";

export interface Press {
  sheet: PlaneGeometry;
  eye: Camera;
  print(tool: ShaderMaterial, onto: WebGLRenderTarget | null, layer?: number): void;
}

export const passOf = (fragmentShader: string, uniforms: ShaderMaterial["uniforms"]) =>
  new ShaderMaterial({
    vertexShader: SCREEN_VERTEX,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
  });

export function createPress(renderer: WebGLRenderer): Press {
  const sheet = new PlaneGeometry(2, 2);
  const eye = new Camera();
  const plate = new Mesh<PlaneGeometry, ShaderMaterial>(sheet);
  plate.frustumCulled = false;
  const bench = new Scene().add(plate);
  return {
    sheet,
    eye,
    print(tool, onto, layer = 0) {
      plate.material = tool;
      renderer.setRenderTarget(onto, layer);
      renderer.render(bench, eye);
    },
  };
}
