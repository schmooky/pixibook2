import 'reflect-metadata';
import { Container } from 'inversify';
import { buildAppContainer } from '@app/pixibook.bindings';

export function buildPixiBookContainer(): Container {
  const host = buildAppContainer();
  const di = new Container({ defaultScope: 'Singleton', autoBindInjectable: false });
  di.parent = host;
  return di;
}
