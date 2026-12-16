import { memo } from 'react';
import tablet from '../../assets/pixel/engineer-tablet.webp';
import inspect from '../../assets/pixel/engineer-inspect.webp';
import drone from '../../assets/pixel/engineer-drone.webp';
import point from '../../assets/pixel/engineer-point.webp';
import edge from '../../assets/pixel/engineer-edge.webp';
import workstation from '../../assets/pixel/engineer-workstation-v2.png';

const actions = { pod: tablet, fire: tablet, inspection: inspect, drone, safety: point, dota: edge, travel: inspect };


function Equipment({ scene }) {
  if (scene === 'drone') return <svg className="field-drone" viewBox="0 0 80 40" shapeRendering="crispEdges">
    <path fill="#152e38" d="M9 7h8v7h12v-4h22v4h12V7h8v12H55v6H45v8H35v-8H25v-6H9z"/>
    <path fill="#eab15c" d="M28 12h24v7H28zM11 12h4v4h-4zM65 12h4v4h-4z"/>
    <path fill="#fff1c7" d="M31 12h17v2H31z"/>
    <path fill="#69e9ce" d="M38 26h5v5h-5zM11 17h4v2h-4z"/>
    <path className="rotors" fill="#273944" d="M0 4h26v3H0zM54 4h26v3H54z"/>
  </svg>;
  if (!['inspection', 'fire', 'safety'].includes(scene)) return null;
  return <svg className="field-display" viewBox="0 0 66 46" shapeRendering="crispEdges">
    <path fill="#102330" d="M0 4h4V0h58v4h4v38h-4v4H4v-4H0z"/>
    <path fill="#29515a" d="M3 9h60v32H3z"/>
    <path fill="#9bffe0" d="M5 3h18v3H5zM56 3h5v3h-5z"/>
    {scene === 'fire' ? <path fill="#ff9861" d="M12 37V26h5v5h4V20h4v-7h4v10h5v-4h4v9h4v9z"/> :
      <path fill="none" stroke="#94ffce" strokeWidth="2" d="M9 24h9v-6h5v14h6V14h5v10h8v-4h5v7h9"/>}
    <path className="sim-alarm" fill="#ffca63" d="M51 12h7v5h-7zM51 20h7v3h-7zM51 26h7v3h-7z"/>
  </svg>;
}

/** Scene-specific character poses for each stop. */
export function Actor({ scene }) {
  const action = actions[scene];
  if (action) return <span className="actor action-actor" data-scene={scene} aria-hidden="true">
    <img className="action-person" src={action} alt="" />
    <Equipment scene={scene} />
  </span>;
  return <span className="actor workstation-actor" data-scene={scene} aria-hidden="true">
    <img className="workstation-image" src={workstation} alt="" />
  </span>;
}

export const WalkingCharacter = memo(function WalkingCharacter() {
  return <div className="walker" id="walker" aria-hidden="true">
    <span className="pixel-walker" />
  </div>;
});
