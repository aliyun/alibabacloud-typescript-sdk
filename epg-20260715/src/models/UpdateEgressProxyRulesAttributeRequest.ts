// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEgressProxyRulesAttributeRequestEgressProxyRulesAddConditions extends $dara.Model {
  /**
   * @remarks
   * The key of the match condition. The value must match the effective phase of the rule and be used with the corresponding category of operator. Valid values:
   * 
   * - **request:SourceIp**: the source IP address of the request. Used with IP address operators. Supported in the PreDns and PreRequest phases.
   * 
   * - **request:DestinationDomain**: the destination domain name of the request. Used with string operators. Supported in the PreDns and PreRequest phases.
   * 
   * - **request:Http:Uri**: the URI of the HTTP request. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:Method**: the HTTP request method. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:UserAgent**: the User-Agent of the HTTP request. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:ContentType**: the Content-Type of the HTTP request. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:Header**: the HTTP request header. Used with string operators. Supported in the PreRequest phase. When used, append the header name to the key in the format of request:Http:Header/<HeaderName>.
   * 
   * - **request:Protocol**: the request protocol. Used with string operators. Supported in the PreRequest phase.
   * 
   * This parameter is required.
   * 
   * @example
   * request:DestinationDomain
   */
  conditionKey?: string;
  /**
   * @remarks
   * The operator of the match condition. Must be used with a condition key. Valid values:
   * 
   * - **StringEquals**: exact string match.
   * 
   * - **StringNotEquals**: string not equal.
   * 
   * - **StringEqualsIgnoreCase**: case-insensitive exact string match.
   * 
   * - **StringNotEqualsIgnoreCase**: case-insensitive string not equal.
   * 
   * - **StringPrefixMatch**: string prefix match.
   * 
   * - **StringPrefixMatchIgnoreCase**: case-insensitive string prefix match.
   * 
   * - **StringPrefixNotMatch**: string prefix not match.
   * 
   * - **StringPrefixNotMatchIgnoreCase**: case-insensitive string prefix not match.
   * 
   * - **StringSuffixMatch**: string suffix match.
   * 
   * - **StringSuffixMatchIgnoreCase**: case-insensitive string suffix match.
   * 
   * - **StringSuffixNotMatch**: string suffix not match.
   * 
   * - **StringSuffixNotMatchIgnoreCase**: case-insensitive string suffix not match.
   * 
   * - **StringRegexMatch**: string regular expression match.
   * 
   * - **StringRegexNotMatch**: string regular expression not match.
   * 
   * - **StringWildcardMatch**: string wildcard match.
   * 
   * - **StringWildcardMatchIgnoreCase**: case-insensitive string wildcard match.
   * 
   * - **StringWildcardNotMatch**: string wildcard not match.
   * 
   * - **StringWildcardNotMatchIgnoreCase**: case-insensitive string wildcard not match.
   * 
   * - **IpAddress**: the source IP address belongs to the specified IP address or CIDR block.
   * 
   * - **NotIpAddress**: the source IP address does not belong to the specified IP address or CIDR block.
   * 
   * This parameter is required.
   * 
   * @example
   * StringEquals
   */
  conditionOperator?: string;
  /**
   * @remarks
   * The list of condition values.
   * 
   * This parameter is required.
   */
  conditionValues?: string[];
  static names(): { [key: string]: string } {
    return {
      conditionKey: 'ConditionKey',
      conditionOperator: 'ConditionOperator',
      conditionValues: 'ConditionValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionKey: 'string',
      conditionOperator: 'string',
      conditionValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.conditionValues)) {
      $dara.Model.validateArray(this.conditionValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyRulesAttributeRequestEgressProxyRulesRemoveConditions extends $dara.Model {
  /**
   * @remarks
   * The key of the match condition. The value must match the effective phase of the rule and be used with the corresponding category of operator. Valid values:
   * 
   * - **request:SourceIp**: the source IP address of the request. Used with IP address operators. Supported in the PreDns and PreRequest phases.
   * 
   * - **request:DestinationDomain**: the destination domain name of the request. Used with string operators. Supported in the PreDns and PreRequest phases.
   * 
   * - **request:Http:Uri**: the URI of the HTTP request. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:Method**: the HTTP request method. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:UserAgent**: the User-Agent of the HTTP request. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:ContentType**: the Content-Type of the HTTP request. Used with string operators. Supported in the PreRequest phase.
   * 
   * - **request:Http:Header**: the HTTP request header. Used with string operators. Supported in the PreRequest phase. When used, append the header name to the key in the format of request:Http:Header/<HeaderName>.
   * 
   * - **request:Protocol**: the request protocol. Used with string operators. Supported in the PreRequest phase.
   * 
   * This parameter is required.
   * 
   * @example
   * request:DestinationDomain
   */
  conditionKey?: string;
  /**
   * @remarks
   * The operator of the match condition. Must be used with a condition key. Valid values:
   * 
   * - **StringEquals**: exact string match.
   * 
   * - **StringNotEquals**: string not equal.
   * 
   * - **StringEqualsIgnoreCase**: case-insensitive exact string match.
   * 
   * - **StringNotEqualsIgnoreCase**: case-insensitive string not equal.
   * 
   * - **StringPrefixMatch**: string prefix match.
   * 
   * - **StringPrefixMatchIgnoreCase**: case-insensitive string prefix match.
   * 
   * - **StringPrefixNotMatch**: string prefix not match.
   * 
   * - **StringPrefixNotMatchIgnoreCase**: case-insensitive string prefix not match.
   * 
   * - **StringSuffixMatch**: string suffix match.
   * 
   * - **StringSuffixMatchIgnoreCase**: case-insensitive string suffix match.
   * 
   * - **StringSuffixNotMatch**: string suffix not match.
   * 
   * - **StringSuffixNotMatchIgnoreCase**: case-insensitive string suffix not match.
   * 
   * - **StringRegexMatch**: string regular expression match.
   * 
   * - **StringRegexNotMatch**: string regular expression not match.
   * 
   * - **StringWildcardMatch**: string wildcard match.
   * 
   * - **StringWildcardMatchIgnoreCase**: case-insensitive string wildcard match.
   * 
   * - **StringWildcardNotMatch**: string wildcard not match.
   * 
   * - **StringWildcardNotMatchIgnoreCase**: case-insensitive string wildcard not match.
   * 
   * - **IpAddress**: the source IP address belongs to the specified IP address or CIDR block.
   * 
   * - **NotIpAddress**: the source IP address does not belong to the specified IP address or CIDR block.
   * 
   * This parameter is required.
   * 
   * @example
   * StringEquals
   */
  conditionOperator?: string;
  /**
   * @remarks
   * The list of condition values.
   * 
   * This parameter is required.
   */
  conditionValues?: string[];
  static names(): { [key: string]: string } {
    return {
      conditionKey: 'ConditionKey',
      conditionOperator: 'ConditionOperator',
      conditionValues: 'ConditionValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionKey: 'string',
      conditionOperator: 'string',
      conditionValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.conditionValues)) {
      $dara.Model.validateArray(this.conditionValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyRulesAttributeRequestEgressProxyRules extends $dara.Model {
  /**
   * @remarks
   * The action to perform on the matched traffic after the rule is hit. Valid values:
   * 
   * - **Allow**: allows the traffic that matches the rule.
   * 
   * - **Deny**: blocks the traffic that matches the rule.
   * 
   * @example
   * Allow
   */
  action?: string;
  /**
   * @remarks
   * The list of match conditions added to the rule. Each condition consists of a condition key (ConditionKey), an operator (ConditionOperator), and condition values (ConditionValues).
   */
  addConditions?: UpdateEgressProxyRulesAttributeRequestEgressProxyRulesAddConditions[];
  /**
   * @remarks
   * The description of the egress proxy rule.
   * The description must be 2 to 256 characters in length. It can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress proxy rule.
   * 
   * This parameter is required.
   * 
   * @example
   * epr-gw80bb6a91dbb775****
   */
  egressProxyRuleId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule. The name must be 2 to 128 characters in length. It must start with a letter or a Chinese character and can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyRuleName?: string;
  /**
   * @remarks
   * The priority of the egress proxy rule within its phase. Valid values: 1 to 1000. A smaller value indicates a higher priority. Rule priorities must be unique within the same phase of a rule group.
   * 
   * @example
   * 10
   */
  priority?: number;
  /**
   * @remarks
   * The list of match conditions removed from the rule. Each condition consists of a condition key (ConditionKey), an operator (ConditionOperator), and condition values (ConditionValues).
   */
  removeConditions?: UpdateEgressProxyRulesAttributeRequestEgressProxyRulesRemoveConditions[];
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      addConditions: 'AddConditions',
      description: 'Description',
      egressProxyRuleId: 'EgressProxyRuleId',
      egressProxyRuleName: 'EgressProxyRuleName',
      priority: 'Priority',
      removeConditions: 'RemoveConditions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      addConditions: { 'type': 'array', 'itemType': UpdateEgressProxyRulesAttributeRequestEgressProxyRulesAddConditions },
      description: 'string',
      egressProxyRuleId: 'string',
      egressProxyRuleName: 'string',
      priority: 'number',
      removeConditions: { 'type': 'array', 'itemType': UpdateEgressProxyRulesAttributeRequestEgressProxyRulesRemoveConditions },
    };
  }

  validate() {
    if(Array.isArray(this.addConditions)) {
      $dara.Model.validateArray(this.addConditions);
    }
    if(Array.isArray(this.removeConditions)) {
      $dara.Model.validateArray(this.removeConditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyRulesAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The ClientToken parameter can contain only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is different.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run on the request. Valid values:
   * 
   * - **true**: performs a dry run and does not update the rules. The system checks whether required parameters are specified, the request format is valid, and the service limits are met. If the request fails the dry run, an error message is returned. If the request passes the dry run, the DryRunOperation error code is returned.
   * 
   * - **false** (default): performs a normal request. If the request passes the dry run, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress rule group.
   * 
   * This parameter is required.
   * 
   * @example
   * eprg-gw80bb6a95380edb****
   */
  egressProxyRuleGroupId?: string;
  /**
   * @remarks
   * The list of egress proxy rules.
   * 
   * This parameter is required.
   */
  egressProxyRules?: UpdateEgressProxyRulesAttributeRequestEgressProxyRules[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      egressProxyRuleGroupId: 'EgressProxyRuleGroupId',
      egressProxyRules: 'EgressProxyRules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      egressProxyRuleGroupId: 'string',
      egressProxyRules: { 'type': 'array', 'itemType': UpdateEgressProxyRulesAttributeRequestEgressProxyRules },
    };
  }

  validate() {
    if(Array.isArray(this.egressProxyRules)) {
      $dara.Model.validateArray(this.egressProxyRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

