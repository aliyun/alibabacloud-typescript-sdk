// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSnapshotJobRequest extends $dara.Model {
  /**
   * @remarks
   * The job input. For more information, see [Input details](~~29253#section-f3p-d24-y2b~~).
   * 
   * > - In ApsaraVideo Media Processing API operations, the Object parameter must be [URL-encoded](https://help.aliyun.com/document_detail/423796.html) based on UTF-8.
   *    - The OSS region must be the same as the region where MPS resides.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"example-bucket","Location":"example-location","Object":"example%2Ftest.flv"}
   */
  input?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The MPS queue ID. For more information, see [Terms](https://help.aliyun.com/document_detail/29197.html).
   * 
   * - Valid values: You can query and create MPS queues by choosing **Global Settings** > **MPS queues** in the [MPS console](https://mps.console.aliyun.com/overview).
   * - If you require asynchronous notifications, attach an MNS message to the MPS queue. For more information, see <props="china">[accept message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[accept message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   * 
   * @example
   * dd3dae411e704030b921e52698e5****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The snapshot configuration. For more information, see [SnapshotConfig parameters](~~29253#section-zh2-324-y2b~~).
   * 
   * This parameter is required.
   * 
   * @example
   * {"OutputFile":{"Bucket":"example-001","Location":"example-location","Object":"{Count}.jpg"},"Time":"5","Num":"10","Interval":"20"}
   */
  snapshotConfig?: string;
  /**
   * @remarks
   * The custom user data. The value can contain Chinese and English characters, digits, and hyphens (-), and cannot start with a special character. The maximum length is 1,024 bytes.
   * 
   * @example
   * testid-001
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      input: 'Input',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      snapshotConfig: 'SnapshotConfig',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      snapshotConfig: 'string',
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

