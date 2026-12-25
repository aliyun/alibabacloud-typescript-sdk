// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The endpoint of the instance. You can call the [ListInstances](https://help.aliyun.com/document_detail/141936.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 172.17.XXX.XXX
   */
  host?: string;
  /**
   * @remarks
   * The connection port of the instance. You can call the [ListInstances](https://help.aliyun.com/document_detail/141936.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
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
  /**
   * @remarks
   * The SID of the instance. You can call the [ListInstances](https://help.aliyun.com/document_detail/141936.html) operation to obtain the value of this parameter.
   * 
   * @example
   * test
   */
  sid?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 2***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      host: 'Host',
      port: 'Port',
      realLoginUserUid: 'RealLoginUserUid',
      sid: 'Sid',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      port: 'number',
      realLoginUserUid: 'string',
      sid: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

