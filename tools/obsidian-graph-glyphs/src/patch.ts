/**
 * Minimal method patcher (own code; no monkey-around dependency).
 * Unpatch restores the original only if our wrapper is still the installed method; if another
 * plugin wrapped on top of us, our wrapper stays in its chain but becomes a pass-through.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFn = (this: any, ...args: any[]) => any;

export function patchMethod<T extends object>(target: T, name: string, makeImpl: (original: AnyFn) => AnyFn): () => void {
	const host = target as unknown as Record<string, AnyFn>;
	const hadOwn = Object.prototype.hasOwnProperty.call(target, name);
	const original = host[name];
	if (typeof original !== "function") throw new Error(`graph-glyphs: ${name} is not a function`);
	const impl = makeImpl(original);
	let active = true;
	const wrapper: AnyFn = function (this: unknown, ...args: unknown[]) {
		return active ? impl.apply(this, args) : original.apply(this, args);
	};
	host[name] = wrapper;
	return () => {
		active = false;
		if (host[name] === wrapper) {
			if (hadOwn) host[name] = original;
			else delete host[name];
		}
	};
}
