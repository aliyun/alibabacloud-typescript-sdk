// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMediaWorkflowTriggerModeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the media workflow to be updated. You can obtain the ID by choosing **MPS Console** > **Workflow Management** > **Workflow Settings**.
   * 
   * This parameter is required.
   * 
   * @example
   * e00732b977da427d9177a4dee646****
   */
  mediaWorkflowId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The trigger mode. Valid values:
   * 
   * - **OssAutoTrigger**: Automatically triggered.
   * 
   * - **NotInAuto**: Not automatically triggered.
   * 
   * This parameter is required.
   * 
   * @example
   * NotInAuto
   */
  triggerMode?: string;
  static names(): { [key: string]: string } {
    return {
      mediaWorkflowId: 'MediaWorkflowId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      triggerMode: 'TriggerMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaWorkflowId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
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

