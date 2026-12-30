// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDefenseRuleStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. If you do not specify this parameter, idempotence is not verified. You can use the client to generate the value, but you must ensure that it is unique among different requests. We recommend that you use a UUID. The token must be 1 to 64 characters in length, and can contain only letters, digits, and hyphens (-). It is case-sensitive.
   * 
   * - When you retry a request, use the same **ClientToken** and keep other business request parameters unchanged.
   * 
   * - Within the idempotence validity period, if the original request has been successfully executed, a repeated request returns the business result of the original request.
   * 
   * - If the original request is being processed, the **IdempotentRequestInProgress** error is returned. Try again later.
   * 
   * - If you use the same **ClientToken** but specify different business request parameters, the **IdempotentParameterMismatch** error is returned.
   * 
   * - The idempotence record of a successful request is valid for **10** minutes. After the validity period expires, a repeated request may be executed again.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426614174000
   */
  clientToken?: string;
  /**
   * @remarks
   * The type of the protection rule.
   * 
   * @example
   * template
   */
  defenseType?: string;
  /**
   * @remarks
   * Specifies whether to enable the dry run mode. If you do not specify this parameter, a normal request is sent. Valid values:
   * 
   * - **true**: Sends a dry run request. The system only checks whether the request meets the execution conditions and does not perform the operation specified by the request. If the dry run fails, the corresponding error code is returned. If the dry run succeeds, the Defense.Control.DryRunOperation error code is returned.
   * 
   * - **false**: Sends a normal request. If the check succeeds, the operation specified by the request is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Instance ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query instance ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_cdnsdf3****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: The Chinese mainland.
   * 
   * - **ap-southeast-1**: Outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The protected object or protected group. This parameter is used for protection rules whose **DefenseType** is **resource**. Specify the name of the protected object or protected group based on **ResourceType**.
   * 
   * @example
   * resource-api-example
   */
  resource?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud resource group.
   * 
   * @example
   * rg-acfm***q
   */
  resourceManagerResourceGroupId?: string;
  /**
   * @remarks
   * The type of the protected target. This parameter is applicable to rules whose **DefenseType** is **resource**. Valid values:
   * 
   * - **single (default)**: A single protected object.
   * - **group**: A protected group.
   * 
   * @example
   * single
   */
  resourceType?: string;
  /**
   * @remarks
   * The ID of the protection rule to be modified.
   * 
   * > You can call the [DescribeDefenseRules](https://help.aliyun.com/document_detail/461426.html) operation to query the ID of the protection rule. You can create a protection rule by calling the [CreateDefenseRule](https://help.aliyun.com/document_detail/461421.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 20002615
   */
  ruleId?: number;
  /**
   * @remarks
   * The target status of the protection rule. Valid values: 
   * - **0**: Disabled.  
   * - **1**: Enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  ruleStatus?: number;
  /**
   * @remarks
   * The ID of the protection rule template.
   * 
   * @example
   * 7239
   */
  templateId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      defenseType: 'DefenseType',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resource: 'Resource',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      resourceType: 'ResourceType',
      ruleId: 'RuleId',
      ruleStatus: 'RuleStatus',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      defenseType: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      regionId: 'string',
      resource: 'string',
      resourceManagerResourceGroupId: 'string',
      resourceType: 'string',
      ruleId: 'number',
      ruleStatus: 'number',
      templateId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

