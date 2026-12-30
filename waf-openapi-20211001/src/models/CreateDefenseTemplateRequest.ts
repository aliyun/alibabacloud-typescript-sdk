// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDefenseTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. If you do not specify this parameter, idempotence is not verified. You can use the client to generate the value, and you must ensure that the value is unique among different requests. Use a UUID. The token must be 1 to 64 characters in length, and can contain only English letters, digits, and hyphens (-). The token is case-sensitive.
   * 
   * - When you retry a request, use the same **ClientToken** and keep other business request parameters unchanged.
   * 
   * - Within the idempotence validity period, if the original request is successfully executed, a repeated request returns the business result of the original request.
   * 
   * - If the original request is being processed, the **IdempotentRequestInProgress** error is returned. Try again later.
   * 
   * - If you use the same **ClientToken** but different business request parameters, the **IdempotentParameterMismatch** error is returned.
   * 
   * - The idempotence record of a successful request is valid for **10** minutes. A repeated request may be re-executed after the validity period expires.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426614174000
   */
  clientToken?: string;
  /**
   * @remarks
   * The protection scenario. For more information, see the **DefenseScene** parameter in [CreateDefenseRule](https://help.aliyun.com/document_detail/461421.html).
   * 
   * This parameter is required.
   * 
   * @example
   * waf_group
   */
  defenseScene?: string;
  /**
   * @remarks
   * The sub-scenario of security protection template. This parameter is required only when security protection scenario (**DefenseScene**) is **bot_manager** or **apisec_shield**. You do not need to specify this parameter for other protection scenarios.
   *  
   * When **DefenseScene** is set to **bot_manager** (Bot Management), valid values:
   *  
   * - **web**: web scenario template.
   * - **app**: app scenario template.
   * - **bot_custom_acl**: advanced custom rule template.
   *  
   * When **DefenseScene** is set to **apisec_shield** (API Security Shield), valid values:
   *  
   * - **sensimask**: sensitive data masking template.
   * - **swagger**: API contract validation template.
   * 
   * @example
   * web
   */
  defenseSubScene?: string;
  /**
   * @remarks
   * The description of the protection template to be created.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The detailed template information. The value is a JSON string. Different key-value pairs indicate different attributes of the protected object. For more information, see the Detail parameter description.
   * 
   * > This parameter applies only to the new basic protection (**waf_base**) and new Bot Management (**bot_manager**) scenarios. This parameter is required for the new Bot Management (**bot_manager**) scenario.
   * 
   * @example
   * {"trafficFeature":"{\"global\":0,\"excludeStatus\":1,\"conditions\":[{\"key\":\"URL\",\"opValue\":\"not-contain\",\"values\":\"test\"}]}"}
   */
  detail?: string;
  /**
   * @remarks
   * Specifies whether to enable the dry run mode. If you do not specify this parameter, a normal request is initiated. Valid values:
   * 
   * - **true**: A dry run request is initiated to check whether the request meets the execution conditions without performing the specified operation. If the dry run fails, the corresponding error code is returned. If the dry run succeeds, the error code Defense.Control.DryRunOperation is returned.
   * 
   * - **false**: A normal request is initiated. The specified operation is performed after the check succeeds.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query the ID of the WAF instance.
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
   * - **cn-hangzhou**: the Chinese mainland.
   * 
   * - **ap-southeast-1**: outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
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
   * The name of the protection template to be created. The name must be 1 to 255 characters in length, and can contain Chinese characters, English letters, digits, underscores (_), periods (.), and hyphens (-).
   * 
   * > Template names for the same protection scenario (**DefenseScene**) must be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * test221
   */
  templateName?: string;
  /**
   * @remarks
   * The source of the protection template to be created. Set the value to **custom**, which indicates user-defined.
   * 
   * This parameter is required.
   * 
   * @example
   * custom
   */
  templateOrigin?: string;
  /**
   * @remarks
   * The status of the protection template to be created. Valid values:
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  templateStatus?: number;
  /**
   * @remarks
   * The type of the protection template to be created. Valid values:
   * - **user_default**: user default protection.
   * - **user_custom**: user custom protection.
   * 
   * This parameter is required.
   * 
   * @example
   * user_default
   */
  templateType?: string;
  /**
   * @remarks
   * The protected object groups to be unbound when you create a default protection template. Use the [**"group1","group2",...**] format.
   * > This parameter takes effect only when you create a **default template** (set **TemplateType** to **user_default**).
   */
  unbindResourceGroups?: string[];
  /**
   * @remarks
   * The protected objects to be unbound when you create a default protection template. Use the [**"XX1","XX2",...**] format.
   * > This parameter takes effect only when you create a **default template** (set **TemplateType** to **user_default**).
   */
  unbindResources?: string[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      defenseScene: 'DefenseScene',
      defenseSubScene: 'DefenseSubScene',
      description: 'Description',
      detail: 'Detail',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      templateName: 'TemplateName',
      templateOrigin: 'TemplateOrigin',
      templateStatus: 'TemplateStatus',
      templateType: 'TemplateType',
      unbindResourceGroups: 'UnbindResourceGroups',
      unbindResources: 'UnbindResources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      defenseScene: 'string',
      defenseSubScene: 'string',
      description: 'string',
      detail: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
      templateName: 'string',
      templateOrigin: 'string',
      templateStatus: 'number',
      templateType: 'string',
      unbindResourceGroups: { 'type': 'array', 'itemType': 'string' },
      unbindResources: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.unbindResourceGroups)) {
      $dara.Model.validateArray(this.unbindResourceGroups);
    }
    if(Array.isArray(this.unbindResources)) {
      $dara.Model.validateArray(this.unbindResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

