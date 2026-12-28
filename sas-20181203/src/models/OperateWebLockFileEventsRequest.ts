// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateWebLockFileEventsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to process all events. Valid values:
   * - **1**: Yes.
   * - **0**: No.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  dealAll?: number;
  /**
   * @remarks
   * The list of alert event IDs.
   * 
   * This parameter is required.
   */
  eventIds?: number[];
  /**
   * @remarks
   * Specifies the processing method for the alert event. Valid values:
   * 
   * - **mark_mis_info**: Marks the event as a false positive.
   * - **rm_mark_mis_info**: Unmarks the false positive.
   * - **offline_handled**: Indicates that the event is processed offline.
   * - **whitelist**: Adds the event to the whitelist.
   * - **rm_whitelist**: Removes the event from the whitelist.
   * 
   * This parameter is required.
   * 
   * @example
   * whitelist
   */
  operationCode?: string;
  /**
   * @remarks
   * The ID of the Resource Directory member account (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      dealAll: 'DealAll',
      eventIds: 'EventIds',
      operationCode: 'OperationCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dealAll: 'number',
      eventIds: { 'type': 'array', 'itemType': 'number' },
      operationCode: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.eventIds)) {
      $dara.Model.validateArray(this.eventIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

