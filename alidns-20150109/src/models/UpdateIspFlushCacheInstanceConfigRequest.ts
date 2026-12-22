// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIspFlushCacheInstanceConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cache refresh instance to modify.
   * 
   * This parameter is required.
   * 
   * @example
   * instance-123
   */
  instanceId?: string;
  /**
   * @remarks
   * The new name of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * updated-name
   */
  instanceName?: string;
  /**
   * @remarks
   * The language of the response. Valid values: zh: Chinese, en: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      instanceName: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

