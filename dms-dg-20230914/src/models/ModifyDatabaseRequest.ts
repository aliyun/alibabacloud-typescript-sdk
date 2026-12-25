// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The database description.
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
   * 817130****
   */
  dbPassword?: string;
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
   * The username used to access the database.
   * 
   * @example
   * test
   */
  dbUserName?: string;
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
   * The database instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-db-n2a285spnpy3****
   */
  instanceId?: string;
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
      dbDescription: 'DbDescription',
      dbName: 'DbName',
      dbPassword: 'DbPassword',
      dbType: 'DbType',
      dbUserName: 'DbUserName',
      host: 'Host',
      instanceId: 'InstanceId',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbDescription: 'string',
      dbName: 'string',
      dbPassword: 'string',
      dbType: 'string',
      dbUserName: 'string',
      host: 'string',
      instanceId: 'string',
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

