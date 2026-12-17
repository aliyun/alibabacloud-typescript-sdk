// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddMediaWorkflowRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the media workflow.
   * 
   * - It cannot be an empty string.
   * - Workflow names must be unique within the same account.
   * - It can be up to 64 characters in length.
   * - It must be encoded in UTF-8.
   * 
   * This parameter is required.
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
   * The topology of the media workflow. The value is a JSON object that includes the activity list and activity dependencies. For more information, see the **Topology example** section below. 
   * 
   * > The region of OSS must be the same as the region of ApsaraVideo Media Processing.
   * 
   * This parameter is required.
   */
  topology?: string;
  /**
   * @remarks
   * The trigger mode. Valid values:
   * 
   * - **OssAutoTrigger**: automatically triggered.
   * 
   * - **NotInAuto**: not automatically triggered.
   * 
   * @example
   * OssAutoTrigger
   */
  triggerMode?: string;
  static names(): { [key: string]: string } {
    return {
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

