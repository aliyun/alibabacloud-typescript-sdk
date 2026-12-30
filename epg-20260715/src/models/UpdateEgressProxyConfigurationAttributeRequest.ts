// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEgressProxyConfigurationAttributeRequestDefaultRulePhaseActions extends $dara.Model {
  /**
   * @remarks
   * The default action to be executed in the PostResponse phase (after the response is returned) when traffic does not hit any rules. This phase supports only the Allow value (default), which allows the traffic.
   * 
   * This parameter is required.
   * 
   * @example
   * Allow
   */
  postResponse?: string;
  /**
   * @remarks
   * The default action to be executed in the PreDns phase (before DNS resolution) when traffic does not hit any rules. Valid values:
   * 
   * - **Allow**: allows the traffic.
   * 
   * - **Deny**: denies the traffic.
   * 
   * This parameter is required.
   * 
   * @example
   * Allow
   */
  preDns?: string;
  /**
   * @remarks
   * The default action to be executed in the PreRequest phase (before request forwarding) when traffic does not hit any rules. Valid values:
   * 
   * - **Allow**: allows the traffic.
   * 
   * - **Deny**: denies the traffic.
   * 
   * This parameter is required.
   * 
   * @example
   * Allow
   */
  preRequest?: string;
  static names(): { [key: string]: string } {
    return {
      postResponse: 'PostResponse',
      preDns: 'PreDns',
      preRequest: 'PreRequest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      postResponse: 'string',
      preDns: 'string',
      preRequest: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyConfigurationAttributeRequestEgressProxyRuleGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the egress proxy rule group.
   * 
   * This parameter is required.
   * 
   * @example
   * eprg-gw80bb6a95380edb****
   */
  egressProxyRuleGroupId?: string;
  /**
   * @remarks
   * The priority of the egress proxy rule group in the egress proxy configuration. Valid values: 1 to 1000. A smaller value indicates a higher priority.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      egressProxyRuleGroupId: 'EgressProxyRuleGroupId',
      priority: 'Priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressProxyRuleGroupId: 'string',
      priority: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyConfigurationAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request is different.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * The default actions to be executed in each effective phase (PreDns, PreRequest, and PostResponse) when traffic does not hit any rules.
   */
  defaultRulePhaseActions?: UpdateEgressProxyConfigurationAttributeRequestDefaultRulePhaseActions;
  /**
   * @remarks
   * The description of the egress proxy configuration. The description must be 2 to 256 characters in length, and can contain letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run. Valid values:
   * 
   * - **true**: performs a dry run and does not update the configuration. The system checks whether required parameters are specified, the request format, and service limits. If the request fails the dry run, an error is returned. If the request passes the dry run, the DryRunOperation error code is returned.
   * 
   * - **false** (default): performs a dry run and sends the request. If the request passes the dry run, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress proxy configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * epc-gw80d16a969933e7****
   */
  egressProxyConfigurationId?: string;
  /**
   * @remarks
   * The name of the egress proxy configuration. The name must be 2 to 128 characters in length, start with a letter or a Chinese character, and can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyConfigurationName?: string;
  /**
   * @remarks
   * The list of referenced egress proxy rule groups.
   */
  egressProxyRuleGroups?: UpdateEgressProxyConfigurationAttributeRequestEgressProxyRuleGroups[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      defaultRulePhaseActions: 'DefaultRulePhaseActions',
      description: 'Description',
      dryRun: 'DryRun',
      egressProxyConfigurationId: 'EgressProxyConfigurationId',
      egressProxyConfigurationName: 'EgressProxyConfigurationName',
      egressProxyRuleGroups: 'EgressProxyRuleGroups',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      defaultRulePhaseActions: UpdateEgressProxyConfigurationAttributeRequestDefaultRulePhaseActions,
      description: 'string',
      dryRun: 'boolean',
      egressProxyConfigurationId: 'string',
      egressProxyConfigurationName: 'string',
      egressProxyRuleGroups: { 'type': 'array', 'itemType': UpdateEgressProxyConfigurationAttributeRequestEgressProxyRuleGroups },
    };
  }

  validate() {
    if(this.defaultRulePhaseActions && typeof (this.defaultRulePhaseActions as any).validate === 'function') {
      (this.defaultRulePhaseActions as any).validate();
    }
    if(Array.isArray(this.egressProxyRuleGroups)) {
      $dara.Model.validateArray(this.egressProxyRuleGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

