// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDomainConfigRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  caller?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  domain?: string;
  httpPort?: string;
  httpToUserIp?: number;
  httpsPort?: string;
  httpsRedirect?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  instanceId?: string;
  isAccessProduct?: number;
  isNonStandardPort?: number;
  loadBalancing?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  protocols?: string;
  region?: string;
  resourceOwnerId?: number;
  rsType?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  sourceIps?: string;
  static names(): { [key: string]: string } {
    return {
      caller: 'Caller',
      domain: 'Domain',
      httpPort: 'HttpPort',
      httpToUserIp: 'HttpToUserIp',
      httpsPort: 'HttpsPort',
      httpsRedirect: 'HttpsRedirect',
      instanceId: 'InstanceId',
      isAccessProduct: 'IsAccessProduct',
      isNonStandardPort: 'IsNonStandardPort',
      loadBalancing: 'LoadBalancing',
      protocols: 'Protocols',
      region: 'Region',
      resourceOwnerId: 'ResourceOwnerId',
      rsType: 'RsType',
      sourceIps: 'SourceIps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caller: 'string',
      domain: 'string',
      httpPort: 'string',
      httpToUserIp: 'number',
      httpsPort: 'string',
      httpsRedirect: 'number',
      instanceId: 'string',
      isAccessProduct: 'number',
      isNonStandardPort: 'number',
      loadBalancing: 'number',
      protocols: 'string',
      region: 'string',
      resourceOwnerId: 'number',
      rsType: 'number',
      sourceIps: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

