// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAssetsScaProcessNumRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the application process. Default value: java. Valid values:
   * 
   * - **java**: Java processes.
   * - **php**: PHP processes.
   * 
   * @example
   * java
   */
  bizType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of server UUIDs.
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

