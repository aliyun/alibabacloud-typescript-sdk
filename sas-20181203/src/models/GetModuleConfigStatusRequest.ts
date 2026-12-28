// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModuleConfigStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The list of product modules to query.
   * 
   * This parameter is required.
   */
  moduleNames?: string[];
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * >Call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      moduleNames: 'ModuleNames',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      moduleNames: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.moduleNames)) {
      $dara.Model.validateArray(this.moduleNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

