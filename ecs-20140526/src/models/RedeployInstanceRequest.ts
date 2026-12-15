// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RedeployInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to forcibly stop the instance that is in the Running state.
   * 
   * Default value: false.
   * 
   * > Forcibly stopping an instance is equivalent to a power outage. Data that is not written to the storage devices in the operating system of the instance is lost. Redeploy instances that are already in the Stopped state whenever possible.
   * 
   * @example
   * false
   */
  forceStop?: boolean;
  /**
   * @remarks
   * The instance ID. The instance must be in the Running or Stopped state.
   * 
   * This operation provides a response only to actual system events on the instance and does not provide a response to impersonation events created by invoking CreateSimulatedSystemEvents. For the system event types and states to which this operation can provide a response, see the table in the operation description. You can also invoke DescribeInstanceHistoryEvents to query the system event information of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1azkttqpldxgted****
   */
  instanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      forceStop: 'ForceStop',
      instanceId: 'InstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      forceStop: 'boolean',
      instanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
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

