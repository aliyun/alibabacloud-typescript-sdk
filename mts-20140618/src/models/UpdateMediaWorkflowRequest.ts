// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMediaWorkflowRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the media workflow to be updated. You can obtain the ID by choosing **MPS console** > **Workflow management** > **Workflow settings**.
   * 
   * This parameter is required.
   * 
   * @example
   * 6307eb0d3f85477882d205aa040f****
   */
  mediaWorkflowId?: string;
  /**
   * @remarks
   * The name of the media workflow.
   * 
   * - The name cannot be an empty string.
   * - The name must be unique within the same account.
   * - The name can be up to 64 characters in length.
   * - The name must be encoded in UTF-8.
   * 
   * @example
   * mediaworkflow-example
   */
  name?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The updated topology of the media workflow. The value is a JSON object that includes the list of activities and activity dependencies. 
   * 
   * > The region of the OSS bucket must be the same as the region where MPS is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *       "Activities": {
   *             "Act-Start": {
   *                   "Parameters": {
   *                         "PipelineId": "130266f58161436a80bf07cb12c8****",
   *                         "InputFile": "{\"Bucket\": \"example-bucket-****\",\"Location\": \"cn-shanghai\"}"
   *                   },
   *                   "Type": "Start"
   *             },
   *             "Act-Report": {
   *                   "Parameters": {},
   *                   "Type": "Report"
   *             },
   *             "Act-Transcode-M3U8": {
   *                   "Parameters": {
   *                         "Outputs": "[{\"Object\":\"transcode/{ObjectPrefix}{FileName}\",\"TemplateId\": \"957d1719ee85ed6527b90cf62726****\"}]",
   *                         "OutputBucket": "example-bucket-****",
   *                         "OutputLocation": "cn-shanghai"
   *                   },
   *                   "Type": "Transcode"
   *             }
   *       },
   *       "Dependencies": {
   *             "Act-Start": [
   *                   "Act-Transcode-M3U8"
   *             ],
   *             "Act-Report": [],
   *             "Act-Transcode-M3U8": [
   *                   "Act-Report"
   *             ]
   *       }
   * }
   */
  topology?: string;
  /**
   * @remarks
   * The trigger mode. Valid values:
   * - OssAutoTrigger: Automatically triggers the workflow.
   * - NotInAuto: Does not automatically trigger the workflow.
   * 
   * @example
   * OssAutoTrigger
   */
  triggerMode?: string;
  static names(): { [key: string]: string } {
    return {
      mediaWorkflowId: 'MediaWorkflowId',
      name: 'Name',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      topology: 'Topology',
      triggerMode: 'TriggerMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaWorkflowId: 'string',
      name: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      topology: 'string',
      triggerMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

