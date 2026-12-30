// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEgressProxyIpPoolAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The ClientToken parameter can contain only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is unique.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the egress proxy IP address pool. The description must be 2 to 256 characters in length, and can contain Chinese and English characters and digits. It can also contain commas (,), periods (.), semicolons (;), forward slashes (/), at signs (@), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * 
   * - **true**: performs a dry run and does not update the attributes of the egress proxy IP address pool. The system checks whether required parameters are specified, the request format is valid, and the service limits are met. If the request fails the dry run, an error message is returned. If the request passes the dry run, the DryRunOperation error code is returned.
   * 
   * - **false** (default): sends a normal request. If the request passes the dry run, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress proxy IP address pool.
   * 
   * This parameter is required.
   * 
   * @example
   * eppool-gw80606a59ecc101****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The name of the egress proxy IP address pool. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyIpPoolName?: string;
  /**
   * @remarks
   * The hash factor used for consistent hashing. This parameter is required when the Scheduler parameter is set to ConsistentHash. Valid values:
   * 
   * - **SourceIP**: source IP address.
   * 
   * - **FiveTuple**: 5-tuple.
   * 
   * - **HttpHeader**: HTTP request header. If you set this parameter to HttpHeader, you must also specify the name of the HTTP request header.
   * 
   * @example
   * FiveTuple
   */
  hashFactor?: string;
  /**
   * @remarks
   * The name of the custom hash request header. This parameter is required when the HashFactor parameter is set to HttpHeader. The name must be 1 to 128 characters in length.
   * 
   * @example
   * X-Forwarded-For
   */
  hashHeaderName?: string;
  /**
   * @remarks
   * The scheduling algorithm for egress IP addresses, which specifies how an egress IP address is selected from the IP address pool. Valid values:
   * 
   * - **Random**: random scheduling.
   * 
   * - **ConsistentHash**: consistent hashing. If you set this parameter to ConsistentHash, you must specify the HashFactor parameter.
   * 
   * @example
   * Random
   */
  scheduler?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      description: 'Description',
      dryRun: 'DryRun',
      egressProxyIpPoolId: 'EgressProxyIpPoolId',
      egressProxyIpPoolName: 'EgressProxyIpPoolName',
      hashFactor: 'HashFactor',
      hashHeaderName: 'HashHeaderName',
      scheduler: 'Scheduler',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      dryRun: 'boolean',
      egressProxyIpPoolId: 'string',
      egressProxyIpPoolName: 'string',
      hashFactor: 'string',
      hashHeaderName: 'string',
      scheduler: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

