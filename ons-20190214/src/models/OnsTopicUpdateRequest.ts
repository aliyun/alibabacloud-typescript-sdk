// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTopicUpdateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the instance to which the topic that you want to configure belongs.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The read and write mode of the topic. Valid values:
   * 
   * - **6**: Both read and write operations are supported.
   * - **4**: Write operations are prohibited.
   * - **2**: Read operations are prohibited.
   * 
   * This parameter is required.
   * 
   * @example
   * 6
   */
  perm?: number;
  /**
   * @remarks
   * The name of the topic that you want to configure.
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
      perm: 'Perm',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      perm: 'number',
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

