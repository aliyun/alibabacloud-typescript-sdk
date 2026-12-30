// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyTemplateResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the protection assets to bind. Specify the value in the ["XX1","XX2",...] format.
   */
  bindAssets?: string[];
  /**
   * @remarks
   * The protection object groups to bind. Specify the value in the [**"group1","group2",...**] format.
   */
  bindResourceGroups?: string[];
  /**
   * @remarks
   * The protection objects to bind. Specify the value in the [**"XX1","XX2",...**] format.
   */
  bindResources?: string[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. If you do not specify this parameter, idempotence is not verified. The client generates the token value and ensures that it is unique across different requests. Use a UUID. The token must be 1 to 64 characters in length and can contain only letters, digits, and hyphens (-). It is case-sensitive.
   * 
   * - When you retry a request, use the same **ClientToken** and keep other business request parameters unchanged.
   * 
   * - Within the idempotence validity period, if the original request is successfully executed, a repeated request returns the business result of the original request.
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
   * Specifies whether to enable the dry-run mode. If you do not specify this parameter, a normal request is initiated. Valid values:
   * - **true**: initiates a dry-run request. The system only checks whether the request meets the execution conditions and does not perform the operations specified in the request. If the dry run fails, the system returns the corresponding error code. If the dry run succeeds, the system returns the Defense.Control.DryRunOperation error code.
   * - **false**: initiates a normal request. If the check succeeds, the system performs the operations specified in the request.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Instance ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query instance ID of the WAF instance.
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
   * The ID of the protection template.
   * 
   * This parameter is required.
   * 
   * @example
   * 2291
   */
  templateId?: number;
  /**
   * @remarks
   * The IDs of the protection assets to unbind. Specify the value in the ["XX1","XX2",...] format.
   */
  unbindAssets?: string[];
  /**
   * @remarks
   * The protection object groups to unbind. Specify the value in the [**"group1","group2",...**] format.
   */
  unbindResourceGroups?: string[];
  /**
   * @remarks
   * The protection objects to unbind. Specify the value in the [**"XX1","XX2",...**] format.
   */
  unbindResources?: string[];
  static names(): { [key: string]: string } {
    return {
      bindAssets: 'BindAssets',
      bindResourceGroups: 'BindResourceGroups',
      bindResources: 'BindResources',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      templateId: 'TemplateId',
      unbindAssets: 'UnbindAssets',
      unbindResourceGroups: 'UnbindResourceGroups',
      unbindResources: 'UnbindResources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindAssets: { 'type': 'array', 'itemType': 'string' },
      bindResourceGroups: { 'type': 'array', 'itemType': 'string' },
      bindResources: { 'type': 'array', 'itemType': 'string' },
      clientToken: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
      templateId: 'number',
      unbindAssets: { 'type': 'array', 'itemType': 'string' },
      unbindResourceGroups: { 'type': 'array', 'itemType': 'string' },
      unbindResources: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.bindAssets)) {
      $dara.Model.validateArray(this.bindAssets);
    }
    if(Array.isArray(this.bindResourceGroups)) {
      $dara.Model.validateArray(this.bindResourceGroups);
    }
    if(Array.isArray(this.bindResources)) {
      $dara.Model.validateArray(this.bindResources);
    }
    if(Array.isArray(this.unbindAssets)) {
      $dara.Model.validateArray(this.unbindAssets);
    }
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

