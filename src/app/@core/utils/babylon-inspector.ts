export async function loadBabylonInspector(): Promise<boolean> {
  await Promise.all([
    import('babylonjs-inspector'),
    import('@babylonjs/core/Debug/debugLayer'),
    import('@babylonjs/core/PostProcesses/RenderPipeline/postProcessRenderPipelineManagerSceneComponent'),
    import('@babylonjs/core/Engines/Extensions/engine.query'),
  ]);
  return true;
}
