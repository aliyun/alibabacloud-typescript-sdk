// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsConsumerAccumulateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to query the details of each topic. Valid values:
   * 
   * - **true**: queries the details and returns the details of the **DetailInTopicList** parameter.
   * 
   * - **false**: does not query the details. This is the default value. The **DetailInTopicList** parameter is empty.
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
   * GID_test_consumer_id
   */
  groupId?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      detail: 'Detail',
      groupId: 'GroupId',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: 'boolean',
      groupId: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

