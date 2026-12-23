// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddPrivateRegistryRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the repository.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The additional parameters of the image repository. This parameter is required when **quay** is used. The parameters include:
   * - **namespace**: The namespace.
   * - **authToken**: The authorization token.
   * 
   * @example
   * [{"namespace":"aa","authToken":"aa"}]
   */
  extraParam?: string;
  /**
   * @remarks
   * The network type. Valid values:
   * - **1**: Internet.
   * - **2**: VPC.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  netType?: number;
  /**
   * @remarks
   * The password.
   * 
   * This parameter is required.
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
   * The protocol type. Valid values:
   * - **1**: HTTP.
   * - **2**: HTTPS.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  protocolType?: number;
  /**
   * @remarks
   * The IP address of the repository.
   * 
   * Enter a valid IPv4 address that can be used to connect to the image repository. If you want to specify a domain name for the image repository, use the DomainName parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * `114.55.**.**`
   */
  registryHostIp?: string;
  /**
   * @remarks
   * The region ID.
   * >You can call the [ListImageRegistryRegion](~~ListImageRegistryRegion~~) operation to query the supported region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  registryRegionId?: string;
  /**
   * @remarks
   * The type of the private image repository. Valid values:
   * - **harbor**: harbor environment.
   * - **quay**: quay environment.
   * 
   * This parameter is required.
   * 
   * @example
   * harbor
   */
  registryType?: string;
  /**
   * @remarks
   * The version of the image repository. Valid values:
   * - **V1**: Version 1.0.
   * - **V2**: Version 2.0.
   * 
   * This parameter is required.
   * 
   * @example
   * V2
   */
  registryVersion?: string;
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
   * The username of the image repository.
   * 
   * This parameter is required.
   * 
   * @example
   * demo_user
   */
  userName?: string;
  /**
   * @remarks
   * The instance ID of the VPC.
   * 
   * @example
   * vpc-wz9hs3e5*******908kd
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      extraParam: 'ExtraParam',
      netType: 'NetType',
      password: 'Password',
      port: 'Port',
      protocolType: 'ProtocolType',
      registryHostIp: 'RegistryHostIp',
      registryRegionId: 'RegistryRegionId',
      registryType: 'RegistryType',
      registryVersion: 'RegistryVersion',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      transPerHour: 'TransPerHour',
      userName: 'UserName',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      extraParam: 'string',
      netType: 'number',
      password: 'string',
      port: 'number',
      protocolType: 'number',
      registryHostIp: 'string',
      registryRegionId: 'string',
      registryType: 'string',
      registryVersion: 'string',
      resourceDirectoryAccountId: 'number',
      transPerHour: 'number',
      userName: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

