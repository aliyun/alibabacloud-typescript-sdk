// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImportFpShotJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the DNA library. It is used to import text features in batches. A library can process only one import job in parallel. You can obtain the ID from the response parameters of [Submit a DNA library creation job](https://help.aliyun.com/document_detail/170149.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 88c6ca184c0e47098a5b665e2a12****
   */
  fpDBId?: string;
  /**
   * @remarks
   * The import configuration. The value is a JSON object. Example: `{"SaveType":"onlysave"}`. The `SaveType` field specifies the storage type. Valid values:
   * 
   * - **save**: Deduplicates and imports data.
   * 
   * - **onlysave**: Imports data without deduplication.
   * 
   * This parameter is required.
   * 
   * @example
   * {"SaveType":"onlysave"}
   */
  fpImportConfig?: string;
  /**
   * @remarks
   * The OSS address of the import file. The value is a JSON object. Example: `{"Bucket":"example-bucket","Location":"oss-cn-shanghai","Object":"example.txt"}`.
   * 
   * > The region of the OSS bucket must be the same as the region where ApsaraVideo Media Processing (MPS) is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"example-bucket","Location":"oss-cn-shanghai","Object":"example.txt"}
   */
  input?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. You can obtain the ID from the **MPS console** > **Global Settings** > **MPS Queues** page. It is used to distinguish business and bind message notifications. If this parameter is not specified, the default MPS queue is used and no message notification is bound.
   * 
   * @example
   * ae687c02fe944327ba9631e50da2****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The custom user data. It supports Chinese characters, English letters, digits, and special characters. The maximum length is 128 bytes.
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      fpDBId: 'FpDBId',
      fpImportConfig: 'FpImportConfig',
      input: 'Input',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fpDBId: 'string',
      fpImportConfig: 'string',
      input: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

