// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DedicatedIpChangeWarmupTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the independent IP address, which is the same as the ID of the purchased instance.
   * 
   * @example
   * dmipsg15cdc5517xxxxxx696b25f47xxx8627f
   */
  id?: string;
  /**
   * @remarks
   * The warm-up method.
   * 
   * @example
   * sysCusStream
   */
  warmupType?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      warmupType: 'WarmupType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      warmupType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

