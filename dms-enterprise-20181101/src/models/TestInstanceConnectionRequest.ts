// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestInstanceConnectionRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the account.
   * 
   * @example
   * 1878076129455271
   */
  account?: string;
  /**
   * @remarks
   * The database type. For valid values, see [DbType parameter description](https://help.aliyun.com/document_detail/198106.html).
   * 
   * @example
   * polardb
   */
  dbType?: string;
  /**
   * @remarks
   * The connection endpoint of the instance.
   * 
   * @example
   * xxx.mysql.rds.aliyuncs.com
   */
  host?: string;
  /**
   * @remarks
   * The ID of the instance.
   * 
   * @example
   * 24***
   */
  id?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud database instance.
   * 
   * @example
   * rm-bp1p****
   */
  instanceResourceId?: string;
  /**
   * @remarks
   * The source of the instance.
   * 
   * @example
   * RDS
   */
  instanceSource?: string;
  /**
   * @remarks
   * The database password.
   * 
   * @example
   * ******
   */
  password?: string;
  /**
   * @remarks
   * The connection port of the database.
   * 
   * @example
   * 3306
   */
  port?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      account: 'Account',
      dbType: 'DbType',
      host: 'Host',
      id: 'Id',
      instanceResourceId: 'InstanceResourceId',
      instanceSource: 'InstanceSource',
      password: 'Password',
      port: 'Port',
      region: 'Region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      account: 'string',
      dbType: 'string',
      host: 'string',
      id: 'string',
      instanceResourceId: 'string',
      instanceSource: 'string',
      password: 'string',
      port: 'string',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

