// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The job input. For more information, see [Input details](https://help.aliyun.com/document_detail/29253.html).
   * 
   * > - In ApsaraVideo Media Processing (MPS) API operations, an object must be URL-encoded in UTF-8 before it is used.
   * - The region of the OSS bucket must be the same as the region where MPS is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"exampleBucket","Location":"oss-cn-hangzhou","Object":"example.flv","Referer": "OSS anti-theft chain parameters set by the user in the OSS console"}
   */
  input?: string;
  /**
   * @remarks
   * The OSS bucket where the output file is stored.
   * - The bucket must comply with OSS bucket definitions. For more information, see [Terms](https://help.aliyun.com/document_detail/31827.html).
   * 
   * This parameter is required.
   * 
   * @example
   * exampleBucket
   */
  outputBucket?: string;
  /**
   * @remarks
   * The region (OSS region) of the OSS bucket where the output file is stored.
   * - The OSS bucket must be in the same region as ApsaraVideo Media Processing.
   * - The bucket must comply with OSS bucket definitions. For more information, see [Terms](https://help.aliyun.com/document_detail/31827.html).
   * 
   * @example
   * oss-cn-hangzhou
   */
  outputLocation?: string;
  /**
   * @remarks
   * The job output configurations. For more information, see [Output details](https://help.aliyun.com/document_detail/29253.html).
   * - Outputs is a JSON array of Output objects. The maximum size is 30.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"OutputObject":"exampleOutput.mp4","TemplateId":"6181666213ab41b9bc21da8ff5ff****","WaterMarks":[{"InputFile":{"Bucket":"exampleBucket","Location":"oss-cn-hangzhou","Object":"image_01.png"},"WaterMarkTemplateId":"9b772ce2740d4d55876d8b542d47****"}],"UserData":"testid-001"}]
   */
  outputs?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ApsaraVideo Media Processing (MPS) queue ID. For more information, see [Terms](https://help.aliyun.com/document_detail/31827.html).
   * 
   * - You can view the ID in the [MPS console](https://mps.console.aliyun.com/overview) by choosing **Global Settings** > **MPS queues and callbacks**.
   * 
   * - If you need asynchronous notifications, attach a Message Service (MNS) message to the MPS queue. For more information, see <props="china">[Receive message notifications](https://help.aliyun.com/document_detail/42618.html)<props="intl">[Receive message notifications](https://www.alibabacloud.com/help/zh/apsaravideo-for-media-processing/latest/receive-message-notifications).
   * 
   * This parameter is required.
   * 
   * @example
   * dd3dae411e704030b921e52698e5****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      input: 'Input',
      outputBucket: 'OutputBucket',
      outputLocation: 'OutputLocation',
      outputs: 'Outputs',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: 'string',
      outputBucket: 'string',
      outputLocation: 'string',
      outputs: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

