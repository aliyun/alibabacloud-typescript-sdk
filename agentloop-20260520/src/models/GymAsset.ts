// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GymAsset extends $dara.Model {
  /**
   * @remarks
   * The asset ID in the snapshot.
   * 
   * @example
   * prompt-system
   */
  assetId?: string;
  /**
   * @remarks
   * Indicates whether the asset is available.
   * 
   * @example
   * true
   */
  available?: boolean;
  /**
   * @remarks
   * The size of the asset, in bytes.
   * 
   * @example
   * 1024
   */
  byteSize?: number;
  /**
   * @remarks
   * Indicates whether the asset content can be previewed in the current response.
   * 
   * @example
   * true
   */
  canPreview?: boolean;
  /**
   * @remarks
   * The snapshot content, which is omitted when preview is unavailable or the return budget is exceeded.
   * 
   * @example
   * Please answer the user\"s question
   */
  content?: string;
  /**
   * @remarks
   * The SHA-256 digest of the asset content.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
   */
  digest?: string;
  /**
   * @remarks
   * The asset name.
   * 
   * @example
   * system.md
   */
  name?: string;
  /**
   * @remarks
   * The reason why the asset cannot be selected.
   * 
   * @example
   * The file is too large
   */
  reason?: string;
  /**
   * @remarks
   * The relative path of the asset in the snapshot.
   * 
   * @example
   * prompts/system.md
   */
  relativePath?: string;
  /**
   * @remarks
   * Indicates whether the asset can be selected as an optimization target.
   * 
   * @example
   * true
   */
  selectable?: boolean;
  /**
   * @remarks
   * The optimization target identifier, preferring the asset relative path.
   * 
   * @example
   * prompts/system.md
   */
  targetId?: string;
  /**
   * @remarks
   * The skill version, applicable only to skill assets.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      available: 'available',
      byteSize: 'byteSize',
      canPreview: 'canPreview',
      content: 'content',
      digest: 'digest',
      name: 'name',
      reason: 'reason',
      relativePath: 'relativePath',
      selectable: 'selectable',
      targetId: 'targetId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      available: 'boolean',
      byteSize: 'number',
      canPreview: 'boolean',
      content: 'string',
      digest: 'string',
      name: 'string',
      reason: 'string',
      relativePath: 'string',
      selectable: 'boolean',
      targetId: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

