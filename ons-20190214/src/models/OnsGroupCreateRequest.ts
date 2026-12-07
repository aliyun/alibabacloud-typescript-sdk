// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsGroupCreateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the consumer group that you want to create. The value must meet the following requirements:
   * 
   * - The value must be 2 to 64 characters in length and can contain only letters, digits, hyphens (-), and underscores (_).
   * 
   * - If the instance for which you want to create the group has a namespace, the group ID must be unique within the instance. It cannot be the same as an existing group ID or topic name in the instance. Group IDs can be the same across different instances. For example, a group ID in Instance A can be the same as a group ID or a topic name in Instance B.
   * 
   * - If the instance for which you want to create the group does not have a namespace, the group ID must be globally unique across all instances and regions. It cannot be the same as any existing group ID or topic name.
   * 
   * > * The group ID cannot be changed after the group is created.
   * 
   * - To check whether an instance has a namespace, go to the **Basic Information** section on the **Instance Details** page in the ApsaraMQ for RocketMQ console.
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test_groupId
   */
  groupId?: string;
  /**
   * @remarks
   * The protocol to which the group ID applies. Group IDs for the TCP and HTTP protocols cannot be used interchangeably. Create a separate group ID for each protocol. Valid values:
   * 
   * - **tcp**: This is the default value. The created group ID applies only to message sending and receiving over the TCP protocol.
   * 
   * - **http**: The created group ID applies only to message sending and receiving over the HTTP protocol.
   * 
   * @example
   * tcp
   */
  groupType?: string;
  /**
   * @remarks
   * The ID of the instance to which the group belongs.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The remarks on the group.
   * 
   * @example
   * test
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      groupType: 'GroupType',
      instanceId: 'InstanceId',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      groupType: 'string',
      instanceId: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

