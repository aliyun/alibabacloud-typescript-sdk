// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. The client generates the token. The token must be unique across different requests and is case-sensitive. The token can be up to 64 ASCII characters in length.
   * 
   * @example
   * ETnLKlblzczshOTUbOCzxxxx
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
   * > Used only to verify whether the database connection is successful. No other operations are performed.
   * 
   * @example
   * 1234!2#%A***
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
   * dg-8d9bqu1030m****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The address used to access the database through the host where the gateway is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * 127.0.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * The port used to access the database through the host where the gateway is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The region where the database resides.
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

