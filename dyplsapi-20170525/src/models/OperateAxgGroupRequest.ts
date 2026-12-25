// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateAxgGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the G group in AXG, which is the GID.
   * 
   * You can view the GID by using one of the following methods:
   * - To view the GID, log on to the Phone Number Privacy Protection console, go to the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool) page, filter for **AXG Private Number**, and then click **G Number Group Management** to view the GIDs of all G number groups.
   * - If the G number group was created by calling the [CreateAxgGroup](https://help.aliyun.com/document_detail/110250.html) operation, the **GroupID** response parameter of the operation is the **GroupID** request parameter here.
   * 
   * > A G number group must contain at least one phone number.
   * 
   * This parameter is required.
   * 
   * @example
   * 200001234****
   */
  groupId?: number;
  /**
   * @remarks
   * The phone numbers to be operated on.
   * 
   * Separate multiple phone numbers with commas (,). You can specify up to 200 phone numbers at a time.
   * 
   * > - If you set the **OperateType** parameter to **addNumbers**, the phone numbers specified by the **Numbers** parameter are **added** to the G number group.
   * > - If you set the **OperateType** parameter to **deleteNumbers**, the phone numbers specified by the **Numbers** parameter are **deleted** from the G number group.
   * > - If you set the **OperateType** parameter to **overwriteNumbers**, the existing phone numbers in the G number group are **fully replaced** with the phone numbers specified by the **Numbers** parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1390000****,1380000****
   */
  numbers?: string;
  /**
   * @remarks
   * The type of operation to perform on the G number group. Valid values:
   * - **addNumbers**: adds phone numbers.
   * - **deleteNumbers**: deletes phone numbers.
   * - **overwriteNumbers**: fully replaces phone numbers. All existing phone numbers in the G number group are deleted and new phone numbers are added.
   * 
   * > - You can add up to 200 phone numbers at a time.
   * > - When you fully replace phone numbers, the G number group can contain a maximum of 200 existing phone numbers.
   * 
   * This parameter is required.
   * 
   * @example
   * addNumbers
   */
  operateType?: string;
  ownerId?: number;
  /**
   * @remarks
   * The key of the number pool.
   * 
   * You can obtain the **number pool key** on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool) page in the Phone Number Privacy Protection console.
   * 
   * This parameter is required.
   * 
   * @example
   * FC10000012345****
   */
  poolKey?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      numbers: 'Numbers',
      operateType: 'OperateType',
      ownerId: 'OwnerId',
      poolKey: 'PoolKey',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'number',
      numbers: 'string',
      operateType: 'string',
      ownerId: 'number',
      poolKey: 'string',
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

