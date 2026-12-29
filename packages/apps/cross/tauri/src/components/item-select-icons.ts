import type { ReactElement } from 'react';
import { createElement } from 'react';
import type { IconType } from 'react-icons';
import {
  PiAtom,
  PiBookOpen,
  PiBrain,
  PiBriefcase,
  PiCpu,
  PiCube,
  PiDiceFive,
  PiFlask,
  PiGlobe,
  PiHammer,
  PiHeartbeat,
  PiLightbulb,
  PiPalette,
  PiPuzzlePiece,
  PiRocket,
  PiScales,
  PiSparkle,
  PiTag,
} from 'react-icons/pi';

export const CATEGORY_ICONS: IconType[] = [
  PiAtom,
  PiBookOpen,
  PiBrain,
  PiBriefcase,
  PiCpu,
  PiFlask,
  PiGlobe,
  PiHammer,
  PiHeartbeat,
  PiPalette,
  PiRocket,
  PiScales,
];

export const ITEM_ICONS: IconType[] = [PiCube, PiLightbulb, PiPuzzlePiece, PiSparkle, PiTag];

export const AllItemsIcon = PiDiceFive;

export const pickIcon = (value: string, icons: IconType[]): IconType => {
  const hash = Array.from(value).reduce(
    (accumulator, character) => (accumulator * 31 + (character.codePointAt(0) ?? 0)) >>> 0,
    7,
  );
  return icons[hash % icons.length];
};

export const renderIcon = (Icon: IconType, className: string): ReactElement =>
  createElement(Icon, { className, 'aria-hidden': true });
