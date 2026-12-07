// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsConsumerStatusRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to query detailed information. Valid values:
   * 
   * - **true**: Queries detailed information. You can obtain the **ConsumerConnectionInfoList** and **DetailInTopicList** response parameters.
   * 
   * - **false**: Does not query detailed information. The **ConsumerConnectionInfoList** and **DetailInTopicList** response parameters are empty. This is the default value.
   * 
   * @example
   * true
   */
  detail?: boolean;
  /**
   * @remarks
   * The ID of the consumer group to query.
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test_group_id
   */
  groupId?: string;
  /**
   * @remarks
   * The instance ID corresponding to the group ID to query.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether to print Jstack information. Valid values:
   * - **true**: Prints Jstack information. You can obtain the stack information from the **Jstack** response parameter.
   *  > To print Jstack information, make sure that the **Detail** request parameter is set to **true**.
   * 
   * - **false**: Does not print Jstack information. The **Jstack** response parameter is empty. This is the default value.
   * 
   * @example
   * true
   */
  needJstack?: boolean;
  static names(): { [key: string]: string } {
    return {
      detail: 'Detail',
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      needJstack: 'NeedJstack',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: 'boolean',
      groupId: 'string',
      instanceId: 'string',
      needJstack: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

