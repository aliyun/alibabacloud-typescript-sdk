// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPostResponseConditions extends $dara.Model {
  /**
   * @remarks
   * The key of the matching condition. The value must match the effective phase of the rule and be used with the corresponding category of operator (ConditionOperator). Valid values:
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
   * @example
   * request:DestinationDomain
   */
  conditionKey?: string;
  /**
   * @remarks
   * The operator of the matching condition. Must be used with a condition key (ConditionKey). Valid values:
   * 
   * - **StringEquals**: exact string equality.
   * 
   * - **StringNotEquals**: string inequality.
   * 
   * - **StringEqualsIgnoreCase**: case-insensitive exact string equality.
   * 
   * - **StringNotEqualsIgnoreCase**: case-insensitive string inequality.
   * 
   * - **StringPrefixMatch**: string prefix match.
   * 
   * - **StringPrefixMatchIgnoreCase**: case-insensitive string prefix match.
   * 
   * - **StringPrefixNotMatch**: string prefix mismatch.
   * 
   * - **StringPrefixNotMatchIgnoreCase**: case-insensitive string prefix mismatch.
   * 
   * - **StringSuffixMatch**: string suffix match.
   * 
   * - **StringSuffixMatchIgnoreCase**: case-insensitive string suffix match.
   * 
   * - **StringSuffixNotMatch**: string suffix mismatch.
   * 
   * - **StringSuffixNotMatchIgnoreCase**: case-insensitive string suffix mismatch.
   * 
   * - **StringRegexMatch**: string regular expression match.
   * 
   * - **StringRegexNotMatch**: string regular expression mismatch.
   * 
   * - **StringWildcardMatch**: string wildcard match.
   * 
   * - **StringWildcardMatchIgnoreCase**: case-insensitive string wildcard match.
   * 
   * - **StringWildcardNotMatch**: string wildcard mismatch.
   * 
   * - **StringWildcardNotMatchIgnoreCase**: case-insensitive string wildcard mismatch.
   * 
   * - **IpAddress**: the source IP address belongs to the specified IP address or CIDR block.
   * 
   * - **NotIpAddress**: the source IP address does not belong to the specified IP address or CIDR block.
   * 
   * @example
   * StringEquals
   */
  conditionOperator?: string;
  /**
   * @remarks
   * The list of condition values.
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

export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPostResponse extends $dara.Model {
  /**
   * @remarks
   * The action to perform on the matched traffic after the rule is hit. Valid values:
   * 
   * - **Allow**: allows the traffic that matches the rule to pass through.
   * 
   * - **Deny**: denies the traffic that matches the rule.
   * 
   * @example
   * Allow
   */
  action?: string;
  /**
   * @remarks
   * The list of matching conditions for the rule. Each condition consists of a condition key (ConditionKey), an operator (ConditionOperator), and condition values (ConditionValues). The combination of a condition key and an operator must be unique within the same rule.
   */
  conditions?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPostResponseConditions[];
  /**
   * @remarks
   * The time when the egress proxy rule was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2026-01-15T11:58:34Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the egress proxy rule. The description must be 2 to 256 characters in length, and can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress proxy rule.
   * 
   * @example
   * epr-gw80bb6a91dbb775****
   */
  egressProxyRuleId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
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
   * 3
   */
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      conditions: 'Conditions',
      createTime: 'CreateTime',
      description: 'Description',
      egressProxyRuleId: 'EgressProxyRuleId',
      egressProxyRuleName: 'EgressProxyRuleName',
      priority: 'Priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      conditions: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPostResponseConditions },
      createTime: 'string',
      description: 'string',
      egressProxyRuleId: 'string',
      egressProxyRuleName: 'string',
      priority: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreDnsConditions extends $dara.Model {
  /**
   * @remarks
   * The key of the matching condition. The value must match the effective phase of the rule and be used with the corresponding category of operator (ConditionOperator). Valid values:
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
   * @example
   * request:DestinationDomain
   */
  conditionKey?: string;
  /**
   * @remarks
   * The operator of the matching condition. Must be used with a condition key (ConditionKey). Valid values:
   * 
   * - **StringEquals**: exact string equality.
   * 
   * - **StringNotEquals**: string inequality.
   * 
   * - **StringEqualsIgnoreCase**: case-insensitive exact string equality.
   * 
   * - **StringNotEqualsIgnoreCase**: case-insensitive string inequality.
   * 
   * - **StringPrefixMatch**: string prefix match.
   * 
   * - **StringPrefixMatchIgnoreCase**: case-insensitive string prefix match.
   * 
   * - **StringPrefixNotMatch**: string prefix mismatch.
   * 
   * - **StringPrefixNotMatchIgnoreCase**: case-insensitive string prefix mismatch.
   * 
   * - **StringSuffixMatch**: string suffix match.
   * 
   * - **StringSuffixMatchIgnoreCase**: case-insensitive string suffix match.
   * 
   * - **StringSuffixNotMatch**: string suffix mismatch.
   * 
   * - **StringSuffixNotMatchIgnoreCase**: case-insensitive string suffix mismatch.
   * 
   * - **StringRegexMatch**: string regular expression match.
   * 
   * - **StringRegexNotMatch**: string regular expression mismatch.
   * 
   * - **StringWildcardMatch**: string wildcard match.
   * 
   * - **StringWildcardMatchIgnoreCase**: case-insensitive string wildcard match.
   * 
   * - **StringWildcardNotMatch**: string wildcard mismatch.
   * 
   * - **StringWildcardNotMatchIgnoreCase**: case-insensitive string wildcard mismatch.
   * 
   * - **IpAddress**: the source IP address belongs to the specified IP address or CIDR block.
   * 
   * - **NotIpAddress**: the source IP address does not belong to the specified IP address or CIDR block.
   * 
   * @example
   * StringEquals
   */
  conditionOperator?: string;
  /**
   * @remarks
   * The list of condition values.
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

export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreDns extends $dara.Model {
  /**
   * @remarks
   * The action to perform on the matched traffic after the rule is hit. Valid values:
   * 
   * - **Allow**: allows the traffic that matches the rule to pass through.
   * 
   * - **Deny**: denies the traffic that matches the rule.
   * 
   * @example
   * Allow
   */
  action?: string;
  /**
   * @remarks
   * The list of matching conditions for the rule. Each condition consists of a condition key (ConditionKey), an operator (ConditionOperator), and condition values (ConditionValues). The combination of a condition key and an operator must be unique within the same rule.
   */
  conditions?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreDnsConditions[];
  /**
   * @remarks
   * The time when the egress proxy rule was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2024-08-19T03:34:29Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the egress proxy rule. The description must be 2 to 256 characters in length, and can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress proxy rule.
   * 
   * @example
   * epr-gw80bb6a91dbb775****
   */
  egressProxyRuleId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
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
   * 1
   */
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      conditions: 'Conditions',
      createTime: 'CreateTime',
      description: 'Description',
      egressProxyRuleId: 'EgressProxyRuleId',
      egressProxyRuleName: 'EgressProxyRuleName',
      priority: 'Priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      conditions: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreDnsConditions },
      createTime: 'string',
      description: 'string',
      egressProxyRuleId: 'string',
      egressProxyRuleName: 'string',
      priority: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreRequestConditions extends $dara.Model {
  /**
   * @remarks
   * The key of the matching condition. The value must match the effective phase of the rule and be used with the corresponding category of operator (ConditionOperator). Valid values:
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
   * @example
   * request:DestinationDomain
   */
  conditionKey?: string;
  /**
   * @remarks
   * The operator of the matching condition. Must be used with a condition key (ConditionKey). Valid values:
   * 
   * - **StringEquals**: exact string equality.
   * 
   * - **StringNotEquals**: string inequality.
   * 
   * - **StringEqualsIgnoreCase**: case-insensitive exact string equality.
   * 
   * - **StringNotEqualsIgnoreCase**: case-insensitive string inequality.
   * 
   * - **StringPrefixMatch**: string prefix match.
   * 
   * - **StringPrefixMatchIgnoreCase**: case-insensitive string prefix match.
   * 
   * - **StringPrefixNotMatch**: string prefix mismatch.
   * 
   * - **StringPrefixNotMatchIgnoreCase**: case-insensitive string prefix mismatch.
   * 
   * - **StringSuffixMatch**: string suffix match.
   * 
   * - **StringSuffixMatchIgnoreCase**: case-insensitive string suffix match.
   * 
   * - **StringSuffixNotMatch**: string suffix mismatch.
   * 
   * - **StringSuffixNotMatchIgnoreCase**: case-insensitive string suffix mismatch.
   * 
   * - **StringRegexMatch**: string regular expression match.
   * 
   * - **StringRegexNotMatch**: string regular expression mismatch.
   * 
   * - **StringWildcardMatch**: string wildcard match.
   * 
   * - **StringWildcardMatchIgnoreCase**: case-insensitive string wildcard match.
   * 
   * - **StringWildcardNotMatch**: string wildcard mismatch.
   * 
   * - **StringWildcardNotMatchIgnoreCase**: case-insensitive string wildcard mismatch.
   * 
   * - **IpAddress**: the source IP address belongs to the specified IP address or CIDR block.
   * 
   * - **NotIpAddress**: the source IP address does not belong to the specified IP address or CIDR block.
   * 
   * @example
   * StringEquals
   */
  conditionOperator?: string;
  /**
   * @remarks
   * The list of condition values.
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

export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreRequest extends $dara.Model {
  /**
   * @remarks
   * The action to perform on the matched traffic after the rule is hit. Valid values:
   * 
   * - **Allow**: allows the traffic that matches the rule to pass through.
   * 
   * - **Deny**: denies the traffic that matches the rule.
   * 
   * @example
   * Allow
   */
  action?: string;
  /**
   * @remarks
   * The list of matching conditions for the rule. Each condition consists of a condition key (ConditionKey), an operator (ConditionOperator), and condition values (ConditionValues). The combination of a condition key and an operator must be unique within the same rule.
   */
  conditions?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreRequestConditions[];
  /**
   * @remarks
   * The time when the egress proxy rule was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2024-12-20T15:58:33Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the egress proxy rule. The description must be 2 to 256 characters in length, and can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress proxy rule.
   * 
   * @example
   * epr-gw80bb6a91dbb775****
   */
  egressProxyRuleId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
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
   * 2
   */
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      conditions: 'Conditions',
      createTime: 'CreateTime',
      description: 'Description',
      egressProxyRuleId: 'EgressProxyRuleId',
      egressProxyRuleName: 'EgressProxyRuleName',
      priority: 'Priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      conditions: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreRequestConditions },
      createTime: 'string',
      description: 'string',
      egressProxyRuleId: 'string',
      egressProxyRuleName: 'string',
      priority: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRules extends $dara.Model {
  /**
   * @remarks
   * The list of rules for the PostResponse stage (after the response is returned).
   */
  postResponse?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPostResponse[];
  /**
   * @remarks
   * The list of rules in the PreDns phase (before DNS resolution).
   */
  preDns?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreDns[];
  /**
   * @remarks
   * The list of rules in the PreRequest phase (before request forwarding).
   */
  preRequest?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreRequest[];
  static names(): { [key: string]: string } {
    return {
      postResponse: 'PostResponse',
      preDns: 'PreDns',
      preRequest: 'PreRequest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      postResponse: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPostResponse },
      preDns: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreDns },
      preRequest: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRulesPreRequest },
    };
  }

  validate() {
    if(Array.isArray(this.postResponse)) {
      $dara.Model.validateArray(this.postResponse);
    }
    if(Array.isArray(this.preDns)) {
      $dara.Model.validateArray(this.preDns);
    }
    if(Array.isArray(this.preRequest)) {
      $dara.Model.validateArray(this.preRequest);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyRuleGroupAttributeResponseBodyForwardPolicyUpstreamProxies extends $dara.Model {
  /**
   * @remarks
   * The ID of the upstream proxy.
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

export class GetEgressProxyRuleGroupAttributeResponseBodyForwardPolicy extends $dara.Model {
  /**
   * @remarks
   * The forwarding mode. Valid values:
   * - Direct: direct forwarding
   * - UpstreamProxy: forwarding through an upstream proxy
   * 
   * @example
   * Direct
   */
  mode?: string;
  /**
   * @remarks
   * The list of associated upstream proxies.
   */
  upstreamProxies?: GetEgressProxyRuleGroupAttributeResponseBodyForwardPolicyUpstreamProxies[];
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      upstreamProxies: 'UpstreamProxies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      upstreamProxies: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyForwardPolicyUpstreamProxies },
    };
  }

  validate() {
    if(Array.isArray(this.upstreamProxies)) {
      $dara.Model.validateArray(this.upstreamProxies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyRuleGroupAttributeResponseBodyTags extends $dara.Model {
  /**
   * @remarks
   * The tag key. The key can be up to 128 characters in length and cannot start with `aliyun` or `acs:`. It cannot contain `http://` or `https://`.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value. The value can be up to 256 characters in length and cannot contain `http://` or `https://`.
   * 
   * @example
   * testValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEgressProxyRuleGroupAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the egress rule group was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2025-10-16T15:34:56Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the egress proxy rule group. The description must be 2 to 256 characters in length, and can contain Chinese characters, letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * The ID of the egress IP pool associated with the egress proxy rule group.
   * 
   * @example
   * eppool-gw80d96a96ca0b00****
   */
  egressProxyIpPoolId?: string;
  /**
   * @remarks
   * The ID of the egress proxy rule group.
   * 
   * @example
   * eprg-uf60966a9633667c****
   */
  egressProxyRuleGroupId?: string;
  /**
   * @remarks
   * The name of the egress proxy rule group. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It can contain digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyRuleGroupName?: string;
  /**
   * @remarks
   * The list of egress proxy rules. The rules are grouped by effective phase and sorted by priority in ascending order within the same phase.
   */
  egressProxyRules?: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRules;
  /**
   * @remarks
   * The forwarding policy. This field is not returned when the forwarding mode is Direct and no upstream proxy is associated.
   */
  forwardPolicy?: GetEgressProxyRuleGroupAttributeResponseBodyForwardPolicy;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 01A05AB5-5BED-56ED-8EE9-304FBC2F8537
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmzvr2nr****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The status of the egress rule group. Valid values:
   * 
   * - **Provisioning**: creating
   * 
   * - **Available**: available
   * 
   * - **Configuring**: changing specifications
   * 
   * - **Attaching**: attaching
   * 
   * - **Detaching**: detaching
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The tags of the egress rule group.
   */
  tags?: GetEgressProxyRuleGroupAttributeResponseBodyTags[];
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      egressProxyIpPoolId: 'EgressProxyIpPoolId',
      egressProxyRuleGroupId: 'EgressProxyRuleGroupId',
      egressProxyRuleGroupName: 'EgressProxyRuleGroupName',
      egressProxyRules: 'EgressProxyRules',
      forwardPolicy: 'ForwardPolicy',
      requestId: 'RequestId',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      egressProxyIpPoolId: 'string',
      egressProxyRuleGroupId: 'string',
      egressProxyRuleGroupName: 'string',
      egressProxyRules: GetEgressProxyRuleGroupAttributeResponseBodyEgressProxyRules,
      forwardPolicy: GetEgressProxyRuleGroupAttributeResponseBodyForwardPolicy,
      requestId: 'string',
      resourceGroupId: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': GetEgressProxyRuleGroupAttributeResponseBodyTags },
    };
  }

  validate() {
    if(this.egressProxyRules && typeof (this.egressProxyRules as any).validate === 'function') {
      (this.egressProxyRules as any).validate();
    }
    if(this.forwardPolicy && typeof (this.forwardPolicy as any).validate === 'function') {
      (this.forwardPolicy as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

