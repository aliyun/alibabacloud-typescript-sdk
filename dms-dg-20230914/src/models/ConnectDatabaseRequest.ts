// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConnectDatabaseRequest extends $dara.Model {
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
   * 1234!2#%A****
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
   * test_usr
   */
  dbUserName?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-58c36y906675****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The address used to access the database through the host where the gateway resides.
   * 
   * This parameter is required.
   * 
   * @example
   * 127.0.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * The port used to access the database through the host where the gateway resides.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: number;
  static names(): { [key: string]: string } {
    return {
      dbName: 'DbName',
      dbPassword: 'DbPassword',
      dbType: 'DbType',
      dbUserName: 'DbUserName',
      gatewayId: 'GatewayId',
      host: 'Host',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbName: 'string',
      dbPassword: 'string',
      dbType: 'string',
      dbUserName: 'string',
      gatewayId: 'string',
      host: 'string',
      port: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

