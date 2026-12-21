// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulCheckTaskStatusDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the member accounts of the resource folder belong.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of task IDs.
   */
  taskIds?: string[];
  /**
   * @remarks
   * The list of vulnerability types for the one-click scan.
   */
  types?: string[];
  /**
   * @remarks
   * The UUID of the server to query.
   * 
   * This parameter is required. If this parameter is not provided, the API returns HTTP 503 with the error code ServiceUnavailable.
   * 
   * @example
   * 5d55af3c-35f3-4d4d-8ccc-8c5443b0****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      taskIds: 'TaskIds',
      types: 'Types',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      taskIds: { 'type': 'array', 'itemType': 'string' },
      types: { 'type': 'array', 'itemType': 'string' },
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.taskIds)) {
      $dara.Model.validateArray(this.taskIds);
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

