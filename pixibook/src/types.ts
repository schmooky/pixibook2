import { Application, Container } from 'pixi.js';
import type { Container as DIContainer } from 'inversify';

export type NumberControl = { type: 'number'; key: string; label?: string; min?: number; max?: number; step?: number; default: number };
export type BooleanControl = { type: 'boolean'; key: string; label?: string; default: boolean };
export type TextControl = { type: 'text'; key: string; label?: string; default: string };
export type SelectControl = { type: 'select'; key: string; label?: string; options: string[]; default: string };
export type ColorControl = { type: 'color'; key: string; label?: string; default: string };

export type ControlSchema = NumberControl | BooleanControl | TextControl | SelectControl | ColorControl;
export type ControlArray = readonly ControlSchema[];

type ControlValueFor<S extends ControlSchema> =
  S extends NumberControl ? number :
  S extends BooleanControl ? boolean :
  S extends TextControl ? string :
  S extends SelectControl ? string :
  S extends ColorControl ? string : never;

export type ControlValues<S extends ControlArray> = {
  [K in S[number] as K['key']]: ControlValueFor<K>;
};

export type StoryMeta<S extends ControlArray = readonly []> = {
  id: string;
  title: string;
  description?: string;
  controls?: S;
  assets?: string[];
  dev?: boolean;
};

export type StoryContext<S extends ControlArray = readonly []> = {
  app: Application;
  stage: Container;
  uTime: number;
  di: DIContainer;
  controls: ControlValues<S>;
  onChange: (fn: () => void) => void;
};

export interface PixiStory<S extends ControlArray = readonly []> {
  meta: StoryMeta<S>;
  create(container: Container, ctx: StoryContext<S>): void | (() => void);
}
