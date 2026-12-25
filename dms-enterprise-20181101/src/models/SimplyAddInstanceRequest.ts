// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SimplyAddInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The database password.
   * 
   * This parameter is required.
   * 
   * @example
   * test***
   */
  databasePassword?: string;
  /**
   * @remarks
   * The database username.
   * 
   * This parameter is required.
   * 
   * @example
   * abc
   */
  databaseUser?: string;
  /**
   * @remarks
   * The database endpoint.
   * 
   * @example
   * 192.XXX.0.56
   */
  host?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud instance resource.
   * 
   * @example
   * rm****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the instance is located.
   * 
   * @example
   * cn-hangzhou
   */
  instanceRegion?: string;
  /**
   * @remarks
   * The connection port of the instance.
   * 
   * @example
   * 5432
   */
  port?: number;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account of the user who actually calls the API operation.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  static names(): { [key: string]: string } {
    return {
      databasePassword: 'DatabasePassword',
      databaseUser: 'DatabaseUser',
      host: 'Host',
      instanceId: 'InstanceId',
      instanceRegion: 'InstanceRegion',
      port: 'Port',
      realLoginUserUid: 'RealLoginUserUid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databasePassword: 'string',
      databaseUser: 'string',
      host: 'string',
      instanceId: 'string',
      instanceRegion: 'string',
      port: 'number',
      realLoginUserUid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

