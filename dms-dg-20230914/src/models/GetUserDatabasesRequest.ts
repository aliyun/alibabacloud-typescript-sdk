// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserDatabasesRequest extends $dara.Model {
  /**
   * @remarks
   * The database type.
   * 
   * @example
   * MYSQL
   */
  dbType?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The address used to access the database through the gateway host.
   * 
   * @example
   * 127.0.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * The database instance ID.
   * 
   * @example
   * db-22h1qa9d452f****
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The port used to access the database through the gateway host.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The search keyword.
   * 
   * @example
   * gateway
   */
  searchKey?: string;
  static names(): { [key: string]: string } {
    return {
      dbType: 'DbType',
      gatewayId: 'GatewayId',
      host: 'Host',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      port: 'Port',
      regionId: 'RegionId',
      searchKey: 'SearchKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbType: 'string',
      gatewayId: 'string',
      host: 'string',
      instanceId: 'string',
      pageNumber: 'string',
      pageSize: 'string',
      port: 'number',
      regionId: 'string',
      searchKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

