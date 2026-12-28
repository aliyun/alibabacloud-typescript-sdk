// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HandleUnknownThreatDetectEventRequest extends $dara.Model {
  /**
   * @remarks
   * The list of event IDs.
   */
  eventIdList?: string[];
  /**
   * @remarks
   * The handling remark.
   * 
   * @example
   * Confirmed
   */
  handleRemark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The event handling status. Valid values:
   * 
   * - **1**: Unhandled.
   * - **2**: Blocked.
   * - **3**: Ignored.
   * 
   * @example
   * 3
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      eventIdList: 'EventIdList',
      handleRemark: 'HandleRemark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventIdList: { 'type': 'array', 'itemType': 'string' },
      handleRemark: 'string',
      resourceDirectoryAccountId: 'number',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.eventIdList)) {
      $dara.Model.validateArray(this.eventIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

