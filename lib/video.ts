/**
 * Lance un extrait sans son, et insiste si le téléphone refuse : un iPhone en économie d’énergie n’autorise la lecture
 * qu’après un geste. Le premier toucher de l’écran la lance alors. Rend de quoi tout annuler.
 */
export function launch(v: HTMLVideoElement) {
    const gestures = ['touchend', 'pointerup', 'click'] as const;
    const stop = () => gestures.forEach(g => document.removeEventListener(g, go, true));
    const go = () => { v.play().then(stop, () => { /* refusé : le prochain geste réessaiera, l’image fixe reste en attendant */ }); };
    mute(v);
    gestures.forEach(g => document.addEventListener(g, go, true));
    go();
    return stop;
}

/** React ne pose que la propriété. Des téléphones regardent l’attribut `muted` pour autoriser la lecture automatique. */
export const mute = (v: HTMLVideoElement) => { v.muted = v.defaultMuted = true; };

/** Le WebM d’abord, un quart plus léger. Sauf sur Safari (iPhone, iPad, Mac), qui le lit mal ou pas du tout selon la version : MP4 d’abord. */
export const sources = (clip: string) => {
    const webm = { src: clip, type: 'video/webm' }, mp4 = { src: clip.replace(/\.webm$/, '.mp4'), type: 'video/mp4' };
    return 'webkitSetPresentationMode' in HTMLVideoElement.prototype ? [mp4, webm] : [webm, mp4];
};
