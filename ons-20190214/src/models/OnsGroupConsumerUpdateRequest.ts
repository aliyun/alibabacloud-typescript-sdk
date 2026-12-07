// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsGroupConsumerUpdateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the group to configure.
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test_groupId
   */
  groupId?: string;
  /**
   * @remarks
   * The instance ID associated with the group ID to configure.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether the consumer cluster associated with the group ID has the permission to read messages. Valid values:
   * 
   * - **true**: The consumer cluster associated with the specified group ID has the permission to read messages.
   * 
   * - **false**: The consumer cluster associated with the specified group ID does not have the permission to read messages.
   * 
   * Default value: **true**.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  readEnable?: boolean;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      readEnable: 'ReadEnable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      instanceId: 'string',
      readEnable: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

