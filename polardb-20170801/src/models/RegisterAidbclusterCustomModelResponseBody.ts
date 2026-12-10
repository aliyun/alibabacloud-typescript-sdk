// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegisterAIDBClusterCustomModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a new registration is created. A value of false indicates that an existing registration is updated.
   * 
   * @example
   * true
   */
  created?: boolean;
  /**
   * @remarks
   * The display name and the initial name for client invocation.
   * 
   * @example
   * my-qwen3
   */
  displayModelName?: string;
  /**
   * @remarks
   * The image import status. The initial value is Importing after registration with an image.
   * 
   * @example
   * Importing
   */
  imageImportStatus?: string;
  /**
   * @remarks
   * The model registration ID.
   * 
   * @example
   * 123456
   */
  modelId?: number;
  /**
   * @remarks
   * The custom model registration key.
   * 
   * @example
   * Qwen3-32B
   */
  modelName?: string;
  /**
   * @remarks
   * The model type.
   * 
   * @example
   * custom
   */
  modelType?: string;
  /**
   * @remarks
   * The normalized OSS path.
   * 
   * @example
   * /my-model-bucket/models/qwen3
   */
  ossPath?: string;
  /**
   * @remarks
   * The ID of the AI cache instance for the PFS source.
   * 
   * @example
   * pfs-example
   */
  pfsInstanceId?: string;
  /**
   * @remarks
   * The absolute weight directory for the PFS source.
   * 
   * @example
   * /weights/my-qwen
   */
  pfsPath?: string;
  /**
   * @remarks
   * The model name in the public weight directory.
   * 
   * @example
   * qwen3.6-plus
   */
  publicWeightId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 3AA6E0E4-1234-5678-90AB-1234567890AB
   */
  requestId?: string;
  /**
   * @remarks
   * The effective weight source.
   * 
   * @example
   * pfs
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      created: 'Created',
      displayModelName: 'DisplayModelName',
      imageImportStatus: 'ImageImportStatus',
      modelId: 'ModelId',
      modelName: 'ModelName',
      modelType: 'ModelType',
      ossPath: 'OssPath',
      pfsInstanceId: 'PfsInstanceId',
      pfsPath: 'PfsPath',
      publicWeightId: 'PublicWeightId',
      requestId: 'RequestId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      created: 'boolean',
      displayModelName: 'string',
      imageImportStatus: 'string',
      modelId: 'number',
      modelName: 'string',
      modelType: 'string',
      ossPath: 'string',
      pfsInstanceId: 'string',
      pfsPath: 'string',
      publicWeightId: 'string',
      requestId: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

