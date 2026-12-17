import { Rect } from 'fabric';
import OpenSeadragon from 'openseadragon';
import { expect, it, vi } from 'vitest';
import { createFabricOverlay } from '../../src/fabric-overlay';

it('keeps annotations visible near a rotated viewport corner while culling distant objects', () => {
    // This test uses Fabric's actual visibility check without drawing pixels.
    const context = vi.spyOn(HTMLCanvasElement.prototype, 'getContext')
        .mockReturnValue({ scale: vi.fn() } as unknown as CanvasRenderingContext2D);
    let rotated = true;
    const overlay = createFabricOverlay({
        addHandler: vi.fn(),
        removeHandler: vi.fn(),
        canvas: document.createElement('div'),
        container: { clientWidth: 800, clientHeight: 600 },
        world: {
            getItemAt: () => ({
                imageToViewerElementCoordinates: ({ x, y }: OpenSeadragon.Point) =>
                    rotated ? new OpenSeadragon.Point(400 + x - y, x + y) : new OpenSeadragon.Point(x, y)
            })
        }
    } as unknown as OpenSeadragon.Viewer, {
        fabricCanvasOptions: { enableRetinaScaling: false, renderOnAddRemove: false }
    });

    try {
        const canvas = overlay.fabricCanvas();
        // The rotated transform places this rectangle near screen point (25, 55).
        const corner = new Rect({ left: -160, top: 215, width: 10, height: 10 });
        const distant = new Rect({ left: 1000, top: 1000, width: 10, height: 10 });
        canvas.add(corner, distant);

        expect(canvas.skipOffscreen).toBe(true);
        expect(corner.isOnScreen()).toBe(true);
        expect(distant.isOnScreen()).toBe(false);

        rotated = false;
        overlay.resizeFabric();
        expect(canvas.skipOffscreen).toBe(true);
        expect(corner.isOnScreen()).toBe(false);
    } finally {
        overlay.fabricCanvas().cancelRequestedRender();
        overlay.destroy();
        context.mockRestore();
    }
});
