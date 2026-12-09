/**
 * Shapes of UNDOCUMENTED Obsidian internals (read from the 1.15.1 app bundle, see RESEARCH.md).
 * Everything here is optional on purpose: every access must tolerate the member being missing.
 */
import type { TFile, View } from "obsidian";

export type GraphNodeClickHandler = (evt: MouseEvent | TouchEvent, id: string, type: string) => void;

export interface GraphRendererNode {
	id: string;
	type?: string;
	x: number;
	y: number;
}

export interface GraphRenderer {
	onNodeClick?: GraphNodeClickHandler | null;
	nodeLookup?: Record<string, GraphRendererNode>;
	scale?: number;
	targetScale?: number;
	panX?: number;
	panY?: number;
	panvX?: number;
	panvY?: number;
	width?: number;
	height?: number;
	highlightNode?: GraphRendererNode | null;
	destroyed?: boolean;
	setPan?: (x: number, y: number) => void;
	changed?: () => void;
}

export interface GraphLikeView extends View {
	renderer?: GraphRenderer;
}

export interface CanvasFileNode {
	file?: TFile | null;
	nodeEl?: HTMLElement;
	labelEl?: HTMLElement | null;
}

export interface CanvasLike {
	nodes?: Map<string, CanvasFileNode>;
}

export interface CanvasLikeView extends View {
	canvas?: CanvasLike;
}
