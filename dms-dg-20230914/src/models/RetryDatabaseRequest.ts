// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetryDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * A client-generated token to ensure the idempotence of the request. The token must be unique across requests and is case-sensitive. It can contain up to 64 ASCII characters.
   * 
   * @example
   * demo-request-20261109-0001
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the database.
   * 
   * @example
   * test
   */
  dbDescription?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * test
   */
  dbName?: string;
  /**
   * @remarks
   * The password used to access the database.
   * 
   * @example
   * HongRui****
   */
  dbPassword?: string;
  /**
   * @remarks
   * The type of the database.
   * 
   * @example
   * MYSQL
   */
  dbType?: string;
  /**
   * @remarks
   * The username used to access the database.
   * 
   * @example
   * test
   */
  dbUserName?: string;
  /**
   * @remarks
   * The ID of the database gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The hostname or IP address of the database.
   * 
   * This parameter is required.
   * 
   * @example
   * 127.0.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * The port number of the database.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The ID of the region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dbDescription: 'DbDescription',
      dbName: 'DbName',
      dbPassword: 'DbPassword',
      dbType: 'DbType',
      dbUserName: 'DbUserName',
      gatewayId: 'GatewayId',
      host: 'Host',
      port: 'Port',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dbDescription: 'string',
      dbName: 'string',
      dbPassword: 'string',
      dbType: 'string',
      dbUserName: 'string',
      gatewayId: 'string',
      host: 'string',
      port: 'number',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

