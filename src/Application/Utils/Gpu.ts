let cached: boolean | undefined;

/**
 * True when WebGL runs on the CPU (virtual machines, missing GPU drivers, remote desktops).
 * There the room is drawn with fewer pixels and no antialiasing so it stays usable.
 */
export function isSoftwareRenderer(): boolean {
    if (cached !== undefined) return cached;
    cached = false;
    try {
        const gl = document.createElement('canvas').getContext('webgl');
        const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
        const name = gl && ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
        cached = /swiftshader|llvmpipe|softpipe|svga|software|basic render/i.test(name);
    } catch (e) {}
    return cached;
}
