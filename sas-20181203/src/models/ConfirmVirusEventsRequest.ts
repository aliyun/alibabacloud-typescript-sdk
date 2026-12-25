// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmVirusEventsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to handle all alerts. Valid values:
   * - **1**: Yes.
   * - **0**: No.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  operationAll?: number;
  /**
   * @remarks
   * The handling method for the alert event. Valid values:
   * 
   * - **default**: Deep scan and removal.
   * - **ignore**: Ignore.
   * - **advance_mark_mis_info**: Add to the whitelist.
   * - **manual_handled**: Manually handled.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  operationCode?: string;
  /**
   * @remarks
   * The handling scope of virus defense alerts. This parameter is required when OperationAll is set to 0 and ignored when OperationAll is set to 1.
   * 
   * @example
   * [{\"type\":\"machine\",\"list\":[\"3aedba3d-bd4d-4dfb-bb0d-xxxxxxxxxxxx\"]}]
   */
  operationRange?: string;
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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

