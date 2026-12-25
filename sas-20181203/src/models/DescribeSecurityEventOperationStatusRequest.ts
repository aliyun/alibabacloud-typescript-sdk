// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSecurityEventOperationStatusRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of security alert event IDs.
   * > Both TaskId and SecurityEventIds.N are required. If you specify only one of them, the service returns an HTTP 400 error (MissingTaskId or MissingSecurityEventIds).
   * 
   * This parameter is required.
   * 
   * @example
   * ["909361"]
   */
  securityEventIds?: string[];
  /**
   * @remarks
   * The IP address of the access source.
   * 
   * @example
   * 192.168.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The ID of the task that handles the security alert event. You can obtain the value by calling the [HandleSecurityEvents](~~HandleSecurityEvents~~) operation. The TaskId returned in the response is the value of this parameter.
   * 
   * > Both TaskId and SecurityEventIds are required. If you specify only one of them, the service returns an HTTP 400 error (MissingTaskId or MissingSecurityEventIds).
   * 
   * This parameter is required.
   * 
   * @example
   * 12121
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      securityEventIds: 'SecurityEventIds',
      sourceIp: 'SourceIp',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      securityEventIds: { 'type': 'array', 'itemType': 'string' },
      sourceIp: 'string',
      taskId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.securityEventIds)) {
      $dara.Model.validateArray(this.securityEventIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

