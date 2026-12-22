// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionModuleStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The enabling status of the protection feature module. Valid values:
   * 
   * - **0**: The feature module is disabled.
   * - **1**: The feature module is enabled.
   * 
   * @example
   * 1
   */
  moduleStatus?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19160D5EB0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      moduleStatus: 'ModuleStatus',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      moduleStatus: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

