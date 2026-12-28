// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUnfinishedOnceTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The value of the target object. This parameter is required for all TaskType values. If this parameter is not provided, the service returns HTTP 400 with the error code -101 (ILLEGAL_PARAM). The semantics of the value vary based on TaskType:
   * 
   * - If TaskType is set to IMAGE_SCAN, provide the image digest.
   * - If TaskType is set to ASSETS_COLLECTION, provide the machine UUID.
   * 
   * @example
   * 4fe8e1cd-3c37-4851-b9de-124da32c****
   */
  target?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - **ASSETS_COLLECTION**: asset collection task
   * - **IMAGE_SCAN**: image scan task
   * 
   * This parameter is required.
   * 
   * @example
   * IMAGE_SCAN
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      target: 'Target',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      target: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

