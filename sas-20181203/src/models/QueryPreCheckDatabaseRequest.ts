// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryPreCheckDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the database backup client on the server.
   * > You can call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to obtain this parameter.
   * 
   * You must specify at least one of TaskId and InstanceUuid. If neither is specified, the API returns HTTP 400 with the error code -106.
   * 
   * @example
   * ebc895506c6911ed800000163e0e****
   */
  instanceUuid?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the database precheck task.
   * > You can call the [StartPreCheckDatabase](~~StartPreCheckDatabase~~) operation to obtain this parameter.
   * 
   * You must specify at least one of TaskId and InstanceUuid. If neither is specified, the API returns HTTP 400 with the error code -106.
   * 
   * Call DescribeUniBackupDatabase to obtain the InstanceUuid, and then pass it to StartPreCheckDatabase. The CreateMark returned by StartPreCheckDatabase is the TaskId required for this operation.
   * 
   * @example
   * t-000bc9nqwxsbyvod****
   */
  taskId?: string;
  /**
   * @remarks
   * The region ID of the database server.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  uniRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceUuid: 'InstanceUuid',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      taskId: 'TaskId',
      uniRegionId: 'UniRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceUuid: 'string',
      resourceDirectoryAccountId: 'number',
      taskId: 'string',
      uniRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

