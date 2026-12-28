// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartPreCheckDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The database type. Valid values:
   * 
   * - **MYSQL**
   * - **MSSQL**
   * - **Oracle**
   * 
   * This parameter is required.
   * 
   * @example
   * MYSQL
   */
  databaseType?: string;
  /**
   * @remarks
   * The unique identifier of the database backup client on the server.
   * >You can call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to retrieve this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * ec1c0ba21d2911ed800000163e0e****
   */
  instanceUuid?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The region ID of the database server.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hongkong
   */
  uniRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      databaseType: 'DatabaseType',
      instanceUuid: 'InstanceUuid',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uniRegionId: 'UniRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseType: 'string',
      instanceUuid: 'string',
      resourceDirectoryAccountId: 'number',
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

