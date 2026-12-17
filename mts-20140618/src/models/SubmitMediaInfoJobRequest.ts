// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitMediaInfoJobRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to submit an asynchronous job. Valid values:
   * 
   * - **true**: submits an asynchronous job. This value is recommended.
   * - **false**: does not submit an asynchronous job.
   * 
   * @example
   * true
   */
  async?: boolean;
  /**
   * @remarks
   * The additional configuration for media information analysis, which is a JSON string. Currently, only the needMd5 field (Boolean) is supported. This field specifies whether to calculate and return the MD5 hash value of the input media file. This field takes effect only for asynchronous jobs (when Async is set to **true**). If this field is not configured, the MD5 hash value is not calculated.
   * 
   * @example
   * {"needMd5":true}
   */
  config?: string;
  /**
   * @remarks
   * The job input. For more information, see [Input details](~~29253#section-f3p-d24-y2b~~).
   * 
   * > - In ApsaraVideo Media Processing API operations, the Object parameter must be [URL-encoded](https://help.aliyun.com/document_detail/423796.html) based on UTF-8 before use.
   * - The region of the OSS bucket must be the same as the region where MPS is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"example-bucket","Location":"example-location","Object":"example%2Fexample.flv"}
   */
  input?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. For more information, see [Terms](https://help.aliyun.com/document_detail/29197.html).
   * - Valid values: You can query and create MPS queues in the [MPS console](https://mps.console.aliyun.com/overview) by choosing **Global Settings** > **MPS Queues**.
   * - If you need asynchronous notifications, attach an MNS message to the MPS queue. For more information, see <props="china">[Accept message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Accept message notifications](https://www.alibabacloud.com/help/en/mps/receive-message-notifications/?spm=a2c63.p38356.0.0.b48576d2jxNSca).
   * 
   * @example
   * 88c6ca184c0e432bbf5b665e2a15****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The custom user data. It can contain letters, digits, and hyphens (-), and cannot start with a special character. The maximum length is 1,024 bytes.
   * 
   * @example
   * testid-001
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      async: 'Async',
      config: 'Config',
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
      async: 'boolean',
      config: 'string',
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

