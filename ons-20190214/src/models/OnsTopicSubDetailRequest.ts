// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTopicSubDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the instance to which the topic to query belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The topic to query.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      topic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

