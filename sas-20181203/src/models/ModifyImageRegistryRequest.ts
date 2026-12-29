// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyImageRegistryRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * 114.55.xxx.xxx
   */
  domainName?: string;
  /**
   * @remarks
   * The ID of the image registry. You can obtain the image registry ID by calling the [PageImageRegistry](https://help.aliyun.com/document_detail/471986.html) operation.
   * 
   * @example
   * 390103286
   */
  id?: number;
  /**
   * @remarks
   * The password.
   * 
   * @example
   * Demo****pwd
   */
  password?: string;
  /**
   * @remarks
   * The port number.
   * 
   * @example
   * 80
   */
  port?: number;
  /**
   * @remarks
   * The IP address of the registry.
   * 
   * @example
   * 192.168.0.1
   */
  registryHostIp?: string;
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The number of images scanned per hour.
   * 
   * @example
   * 10
   */
  transPerHour?: number;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * demo_user
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      id: 'Id',
      password: 'Password',
      port: 'Port',
      registryHostIp: 'RegistryHostIp',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      transPerHour: 'TransPerHour',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      id: 'number',
      password: 'string',
      port: 'number',
      registryHostIp: 'string',
      resourceDirectoryAccountId: 'number',
      transPerHour: 'number',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

