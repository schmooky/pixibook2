import 'reflect-metadata';
import { Container } from 'inversify';
import { TYPES } from './di.types';
import { DefaultTimeService } from './services/time';
import { DefaultAssetService } from './services/assets';
import { Mulberry32 } from './services/rng';

export interface AppDI {
  get<T>(serviceIdentifier: symbol): T;
}

export function buildAppContainer(): Container & AppDI {
  const c = new Container({ defaultScope: 'Singleton', autoBindInjectable: false });
  c.bind(TYPES.TimeService).toConstantValue(new DefaultTimeService());
  c.bind(TYPES.AssetService).toConstantValue(new DefaultAssetService());
  c.bind(TYPES.RNG).toConstantValue(new Mulberry32(42));
  return c as Container & AppDI;
}
