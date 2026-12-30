// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDefenseTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, and you must ensure that the value is unique among different requests. Use a UUID. The client token must be 1 to 64 characters in length, and can contain only English letters, digits, and hyphens (-). It is case-sensitive.
   * 
   * - When you retry a request, use the same **ClientToken** and keep other business request parameters unchanged.
   * 
   * - Within the idempotence validity period, if the original request has been successfully executed, a repeated request returns the business result of the original request.
   * 
   * - If the original request is being processed, the **IdempotentRequestInProgress** error is returned. Try again later.
   * 
   * - If you use the same ClientToken but the business request parameters are different, the **IdempotentParameterMismatch** error is returned.
   * 
   * - The idempotence record of a successful request is valid for **10** minutes. After the validity period expires, repeated requests may be executed again.
   * 
   * - If you do not specify this parameter, idempotence check is not performed.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426614174000
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the protection template to be modified.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The detailed template information. For more information, see the Detail parameter in [CreateDefenseTemplate](https://help.aliyun.com/document_detail/461613.html).
   * 
   * @example
   * {"trafficFeature":"{\"global\":0,\"excludeStatus\":1,\"conditions\":[{\"key\":\"URL\",\"opValue\":\"not-contain\",\"values\":\"test\"}]}"}
   */
  detail?: string;
  /**
   * @remarks
   * Specifies whether to enable the dry run mode. If you do not specify this parameter, a normal request is initiated. Valid values:
   * - **true**: initiates a dry run request to check whether the request meets the execution conditions without performing the specified operations. If the dry run fails, the corresponding error code is returned. If the dry run succeeds, the Defense.Control.DryRunOperation error code is returned.
   * - **false**: initiates a normal request. If the check succeeds, the specified operations are performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query the ID of the current WAF instance.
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
   * The ID of the protection template to be modified.
   * 
   * This parameter is required.
   * 
   * @example
   * 7392
   */
  templateId?: number;
  /**
   * @remarks
   * The name of the protection template to be modified. The name must be 1 to 255 characters in length, and can contain Chinese characters, English letters, digits, underscores (_), periods (.), and hyphens (-).
   * 
   * > The names of templates for the same protection scenario (**DefenseScene**) must be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      description: 'Description',
      detail: 'Detail',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      templateId: 'TemplateId',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      detail: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
      templateId: 'number',
      templateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

