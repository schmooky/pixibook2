export interface AssetService { list(): string[]; }
export class DefaultAssetService implements AssetService {
  list(): string[] { return ['/assets/readme.txt']; }
}
