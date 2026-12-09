// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDnsRequestHostAliases extends $dara.Model {
  /**
   * @remarks
   * The list of hostnames mapped to the IP address.
   */
  hostNames?: string[];
  /**
   * @remarks
   * The IP address corresponding to the hostname.
   * 
   * @example
   * 192.0.2.20
   */
  ip?: string;
  static names(): { [key: string]: string } {
    return {
      hostNames: 'HostNames',
      ip: 'Ip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hostNames: { 'type': 'array', 'itemType': 'string' },
      ip: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.hostNames)) {
      $dara.Model.validateArray(this.hostNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyDnsRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * a6f35c0ff7****
   */
  clusterId?: string;
  /**
   * @remarks
   * The list of mappings between hostnames and IP addresses.
   * 
   * This parameter is required.
   */
  hostAliases?: ModifyDnsRequestHostAliases[];
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * f-cn-wwo36qj****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the workspace.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      hostAliases: 'HostAliases',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      hostAliases: { 'type': 'array', 'itemType': ModifyDnsRequestHostAliases },
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.hostAliases)) {
      $dara.Model.validateArray(this.hostAliases);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

