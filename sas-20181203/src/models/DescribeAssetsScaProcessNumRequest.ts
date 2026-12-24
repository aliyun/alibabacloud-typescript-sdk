// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAssetsScaProcessNumRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the application process. Default value: java. Valid values:
   * 
   * - **java**: Java process.
   * - **php**: PHP process.
   * 
   * @example
   * java
   */
  bizType?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUIDs of the servers.
   * 
   * This parameter is required.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      resourceDirectoryAccountId: 'number',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

