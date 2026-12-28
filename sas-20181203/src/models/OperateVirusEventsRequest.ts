// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateVirusEventsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to process all alerts. Valid values:
   * - **1**: Yes.
   * - **0**: No.
   * 
   * If this parameter is set to 0 (No), you must also specify the operation scope by using the OperationRange parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  operationAll?: number;
  /**
   * @remarks
   * The operation to perform on the alert event. Valid values:
   * 
   * - **default**: Deep scan.
   * - **ignore**: Ignore.
   * - **advance_mark_mis_info**: Add to whitelist.
   * - **manual_handled**: Manually processed.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  operationCode?: string;
  /**
   * @remarks
   * The scope of the operation.
   * 
   * This parameter is required when OperationAll is set to 0. If this parameter is not provided, the service returns an HTTP 400 fault with the error message "illegal parameter operationRange".
   * 
   * @example
   * [{\"type\":\"machine\",\"list\":[\"xxxxxxxxx-4cbf-4ca6-a1b7-8a09d1f86ab0\"]}]
   */
  operationRange?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      operationAll: 'OperationAll',
      operationCode: 'OperationCode',
      operationRange: 'OperationRange',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operationAll: 'number',
      operationCode: 'string',
      operationRange: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

