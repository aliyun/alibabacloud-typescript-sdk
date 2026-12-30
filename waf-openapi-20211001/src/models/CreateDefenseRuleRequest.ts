// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDefenseRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, and you must ensure that the value is unique among different requests. We recommend that you use a UUID. The token must be 1 to 64 characters in length and can contain only letters, digits, and hyphens (-). The token is case-sensitive.
   * 
   * - When you retry a request, use the same **ClientToken** and keep other business request parameters unchanged.
   * 
   * - Within the idempotence validity period, if the original request has been successfully executed, a repeated request returns the business result of the original request.
   * 
   * - If the original request is being processed, the **IdempotentRequestInProgress** error is returned. Try again later.
   * 
   * - If the same ClientToken is used but the business request parameters are different, the **IdempotentParameterMismatch** error is returned.
   * 
   * - The idempotence record of a successful request is valid for **10** minutes. After the validity period expires, repeated requests may be executed again.
   * 
   * - If this parameter is not specified, idempotence check is not performed.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426614174000
   */
  clientToken?: string;
  /**
   * @remarks
   * The WAF protection scenario to be created.
   * 
   * Valid values when the protection rule type **DefenseType** is set to **template**:
   * 
   * - **waf_group**: basic protection.
   * - **waf_base**: new version of core web protection.
   * 
   * - **antiscan**: scan protection.
   * 
   * - **ip_blacklist**: IP blacklist.
   * 
   * - **custom_acl**: custom rule.
   * 
   * - **whitelist**: whitelist.
   * 
   * - **region_block**: area blocking (Location Blacklist).
   * 
   * - **custom_response**: custom response of the old version.
   * 
   * - **cc**: HTTP flood protection.
   * 
   * - **tamperproof**: web tamper proofing.
   * 
   * - **dlp**: data leak prevention.
   * 
   * - **spike_throttle**: peak traffic throttling.
   * 
   * - **bot_manager**: bot management.
   * 
   * 
   * Valid values when the protection rule type **DefenseType** is set to **resource**:
   * 
   * -  **account_identifier**: account fetch.
   * 
   * - **custom_response**: custom response of the new version.
   * 
   * - **waf_codec**: decoding.
   * 
   * - **websdk**: WebSDK integration.
   * 
   * - **apisec_shield**: API security protection.
   * 
   * Valid values when the protection rule type **DefenseType** is set to **global**:
   * 
   * -  **regular_custom**: custom regular expression.
   * 
   * - **address_book**: address book.
   * 
   * - **custom_response**: custom response of the new version.
   * > For globally configured custom responses, you can reference them under protected objects or rules. When custom response rules are referenced at different dimensions, the actual effective logic is: rule level > protected object level > default page.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_group
   */
  defenseScene?: string;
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
   * Specifies whether to enable the dry run mode. If this parameter is not specified, a normal request is initiated. Valid values:
   * - **true**: initiates a dry run request. The system only checks whether the request meets the execution conditions and does not perform the operations specified in the request. If the dry run fails, the corresponding error code is returned. If the dry run succeeds, the error code Defense.Control.DryRunOperation is returned.
   * - **false**: initiates a normal request. The system performs the operations specified in the request after the check succeeds.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The WAF instance ID.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query the ID of your WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_v2_public_cn-****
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
   * The protected object corresponding to the created rule.
   * > This parameter is required only when **DefenseType** is set to **resource**.
   * 
   * @example
   * sec****-waf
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
   * The type of the protected target. This parameter is applicable to rules where **DefenseType** is set to **resource**. Valid values:
   * 
   * - **single (default)**: a single protected object.
   * - **group**: a protection group.
   * 
   * @example
   * single
   */
  resourceType?: string;
  /**
   * @remarks
   * The rule configuration content, which is converted into a string in JSON format constructed by a series of parameters.
   * > The specific parameters involved vary depending on the specified **protection rule type** (**DefenseScene**). For more information, see **Protection rule parameter description**.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_group
   */
  rules?: string;
  /**
   * @remarks
   * The ID of the protection template for the protection rule to be created.
   * > This parameter is required only when **DefenseType** is set to **template**.
   * > The number of rules that can be created in a single protection template is limited. For more information, see **Rule quantity limits**. If the limit is reached, you can call the [CreateDefenseTemplate](https://help.aliyun.com/document_detail/461613.html) operation to create a new protection template, or call the [ModifyDefenseRule](https://help.aliyun.com/document_detail/461422.html) operation to modify existing rules.
   * 
   * @example
   * 1122
   */
  templateId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      defenseScene: 'DefenseScene',
      defenseType: 'DefenseType',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resource: 'Resource',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      resourceType: 'ResourceType',
      rules: 'Rules',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      defenseScene: 'string',
      defenseType: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      regionId: 'string',
      resource: 'string',
      resourceManagerResourceGroupId: 'string',
      resourceType: 'string',
      rules: 'string',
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

