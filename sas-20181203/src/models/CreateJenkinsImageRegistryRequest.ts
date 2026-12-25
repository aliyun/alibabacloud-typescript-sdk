// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateJenkinsImageRegistryRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the repository.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The additional parameters for the image repository. Parameters:
   * 
   * - **namespace**: The namespace.
   * - **authToken**: The authentication token.
   * 
   * @example
   * [{\"namespace\":\"aa\",\"authToken\":\"aa\"}]
   */
  extraParam?: string;
  /**
   * @remarks
   * The network type. Valid values:
   * - **1**: Internet.
   * - **2**: VPC.
   * 
   * @example
   * 1
   */
  netType?: number;
  /**
   * @remarks
   * The password.
   * 
   * @example
   * Harbor********
   */
  password?: string;
  /**
   * @remarks
   * The validity period of the asset, in days.
   * 
   * @example
   * 30
   */
  persistenceDay?: number;
  /**
   * @remarks
   * The protocol type. Valid values:
   * - **1**: HTTP.
   * - **2**: HTTPS.
   * 
   * @example
   * 1
   */
  protocolType?: number;
  /**
   * @remarks
   * The region ID of the repository.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The IP address of the repository.
   * 
   * @example
   * 114.55.XXX.XXX
   */
  registryHostIp?: string;
  /**
   * @remarks
   * The alias of the image repository.
   * 
   * @example
   * testRepo
   */
  registryName?: string;
  /**
   * @remarks
   * The type of the image repository. Valid values:
   * 
   * - **CI/CD**: Jenkins environment.
   * 
   * @example
   * CI/CD
   */
  registryType?: string;
  /**
   * @remarks
   * The version of the image repository. Default value: -. Valid values:
   * 
   * - **-**: Default.
   * - **V1**: Version 1.0.
   * - **V2**: Version 2.0.
   * 
   * @example
   * V1
   */
  registryVersion?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The IP address of the request source.
   * 
   * @example
   * 41.121.XXX.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The number of images scanned per hour.
   * 
   * @example
   * 30
   */
  transPerHour?: number;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * RegistryUser
   */
  userName?: string;
  /**
   * @remarks
   * The instance ID of the VPC.
   * 
   * @example
   * vpc-2ze4aoqgeu51ydfb8****
   */
  vpcId?: string;
  /**
   * @remarks
   * The IP address whitelist.
   * 
   * @example
   * 192.168.XXX.XXX
   */
  whiteList?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      extraParam: 'ExtraParam',
      netType: 'NetType',
      password: 'Password',
      persistenceDay: 'PersistenceDay',
      protocolType: 'ProtocolType',
      regionId: 'RegionId',
      registryHostIp: 'RegistryHostIp',
      registryName: 'RegistryName',
      registryType: 'RegistryType',
      registryVersion: 'RegistryVersion',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      transPerHour: 'TransPerHour',
      userName: 'UserName',
      vpcId: 'VpcId',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      extraParam: 'string',
      netType: 'number',
      password: 'string',
      persistenceDay: 'number',
      protocolType: 'number',
      regionId: 'string',
      registryHostIp: 'string',
      registryName: 'string',
      registryType: 'string',
      registryVersion: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      transPerHour: 'number',
      userName: 'string',
      vpcId: 'string',
      whiteList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

