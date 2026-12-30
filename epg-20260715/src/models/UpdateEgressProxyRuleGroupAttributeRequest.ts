// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEgressProxyRuleGroupAttributeRequestForwardPolicyAddUpstreamProxies extends $dara.Model {
  /**
   * @remarks
   * The ID of the upstream proxy. This ID is required for each list item when AddUpstreamProxies is specified.
   * 
   * @example
   * epus-bp1ab2cd3ef4gh****
   */
  egressProxyUpstreamId?: string;
  static names(): { [key: string]: string } {
    return {
      egressProxyUpstreamId: 'EgressProxyUpstreamId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyUpstreamId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyRuleGroupAttributeRequestForwardPolicyRemoveUpstreamProxies extends $dara.Model {
  /**
   * @remarks
   * The ID of the upstream proxy. This ID is required for each list item when RemoveUpstreamProxies is specified.
   * 
   * @example
   * epus-bp1ab2cd3ef4gh****
   */
  egressProxyUpstreamId?: string;
  static names(): { [key: string]: string } {
    return {
      egressProxyUpstreamId: 'EgressProxyUpstreamId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyUpstreamId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyRuleGroupAttributeRequestForwardPolicy extends $dara.Model {
  /**
   * @remarks
   * The list of upstream proxies to be added.
   */
  addUpstreamProxies?: UpdateEgressProxyRuleGroupAttributeRequestForwardPolicyAddUpstreamProxies[];
  /**
   * @remarks
   * Required when ForwardPolicy is specified. Direct indicates direct forwarding and clears all upstream proxy associations. UpstreamProxy indicates forwarding through an upstream proxy. You must specify AddUpstreamProxies or RemoveUpstreamProxies, and at least one upstream proxy must be retained after the update.
   * 
   * @example
   * Direct
   */
  mode?: string;
  /**
   * @remarks
   * The list of upstream proxies to be disassociated.
   */
  removeUpstreamProxies?: UpdateEgressProxyRuleGroupAttributeRequestForwardPolicyRemoveUpstreamProxies[];
  static names(): { [key: string]: string } {
    return {
      addUpstreamProxies: 'AddUpstreamProxies',
      mode: 'Mode',
      removeUpstreamProxies: 'RemoveUpstreamProxies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addUpstreamProxies: { 'type': 'array', 'itemType': UpdateEgressProxyRuleGroupAttributeRequestForwardPolicyAddUpstreamProxies },
      mode: 'string',
      removeUpstreamProxies: { 'type': 'array', 'itemType': UpdateEgressProxyRuleGroupAttributeRequestForwardPolicyRemoveUpstreamProxies },
    };
  }

  validate() {
    if(Array.isArray(this.addUpstreamProxies)) {
      $dara.Model.validateArray(this.addUpstreamProxies);
    }
    if(Array.isArray(this.removeUpstreamProxies)) {
      $dara.Model.validateArray(this.removeUpstreamProxies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyRuleGroupAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value. Make sure that the value is unique across different requests. The ClientToken parameter can contain only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is different.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the egress rule group. The description must be 2 to 256 characters in length and can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run on the request. Valid values:
   * 
   * - **true**: sends a check request and does not update the rule group. The system checks whether the required parameters are specified, the request format is valid, and the service limits are met. If the request fails the check, the system returns an error. If the request passes the check, the system returns the DryRunOperation error code.
   * 
   * - **false** (default): sends a regular request. If the request passes the check, the system returns an HTTP 2xx status code and performs the operation.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress IP pool associated with the egress rule group. After you specify this parameter, the egress IP pool is associated with the egress rule group.
   * 
   * @example
   * eppool-gw80d96a96ca0b00****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The ID of the egress rule group to be updated.
   * 
   * This parameter is required.
   * 
   * @example
   * eprg-uf60966a9633667c****
   */
  egressProxyRuleGroupId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule group. The name must be 2 to 128 characters in length and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyRuleGroupName?: string;
  /**
   * @remarks
   * The forwarding rule.
   */
  forwardPolicy?: UpdateEgressProxyRuleGroupAttributeRequestForwardPolicy;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      description: 'Description',
      dryRun: 'DryRun',
      egressProxyIpPoolId: 'EgressProxyIpPoolId',
      egressProxyRuleGroupId: 'EgressProxyRuleGroupId',
      egressProxyRuleGroupName: 'EgressProxyRuleGroupName',
      forwardPolicy: 'ForwardPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      dryRun: 'boolean',
      egressProxyIpPoolId: 'string',
      egressProxyRuleGroupId: 'string',
      egressProxyRuleGroupName: 'string',
      forwardPolicy: UpdateEgressProxyRuleGroupAttributeRequestForwardPolicy,
    };
  }

  validate() {
    if(this.forwardPolicy && typeof (this.forwardPolicy as any).validate === 'function') {
      (this.forwardPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

