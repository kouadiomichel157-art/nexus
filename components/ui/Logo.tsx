/** Lettres dessinées pour la marque : fût de 11, angles coupés à 45 degrés. Le O de GHOST est la tuile du fantôme. */
const TILE = 'M7 0H52V45L45 52H0V7Z';
const GHOST = 'M19 7H33L43 17V45L34.500 38V45L26 38 17.500 45V38L9 45V17ZM15 21L24 25.500V29.500H15ZM37 21L28 25.500V29.500H37Z';
export const GhostMark = () => <svg className="embleme" viewBox="0 0 52 52" aria-hidden="true"><path fill="var(--jaune)" d={TILE} /><path fill="#111" fillRule="evenodd" d={GHOST} /></svg>;
export const Wordmark = () => (
    <svg className="logo" viewBox="0 -6 363 52" fill="currentColor" fillRule="evenodd" aria-hidden="true">
        <path transform="translate(0 0)" d="M8 0H36V11H13L11 13V27L13 29H25V25H18V16H36V40H8L0 32V8Z"/>
        <path transform="translate(40 0)" d="M0 0H11V14.5H25V0H36V40H25V25.5H11V40H0Z"/>
        <g transform="translate(79 -6)"><path fill="var(--jaune)" d={TILE} /><path fill="#111" d={GHOST} /></g>
        <path transform="translate(134 0)" d="M8 0H35V10.5H11V15H27L35 23V32L27 40H0V29.500H24V25H8L0 17V8Z"/>
        <path transform="translate(173 0)" d="M0 0H33V11H22V40H11V11H0Z"/>
        <g transform="translate(215 16) scale(.6)" fill="var(--jaune)">
            <path transform="translate(0 0)" d="M0 0H12L22 15 32 0H44V40H33V18L22 33 11 18V40H0Z"/>
            <path transform="translate(49 0)" d="M13 0H26L39 40H27.500L25.500 33H13.500L11.500 40H0ZM16.300 23H22.700L19.500 12Z"/>
            <path transform="translate(93 0)" d="M0 0H28L36 8V19L30.500 24.500 37 40H25L19.500 27H11V40H0ZM11 10.500H25V16.500H11Z"/>
            <path transform="translate(134 0)" d="M0 0H11V14L23 0H37L21 18.500 38 40H24L13.500 26 11 29V40H0Z"/>
            <path transform="translate(177 0)" d="M0 0H31V10.500H11V15H28V25H11V29.500H31V40H0Z"/>
            <path transform="translate(213 0)" d="M0 0H33V11H22V40H11V11H0Z"/>
        </g>
    </svg>
);
