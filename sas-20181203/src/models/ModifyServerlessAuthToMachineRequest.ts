// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyServerlessAuthToMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The query conditions for applications.
   * 
   * @example
   * **7ad7e3a
   */
  appCriteria?: string;
  /**
   * @remarks
   * The instance type. Valid values:
   * - **SERVERLESS**: Serverless asset.
   * 
   * @example
   * SERVERLESS
   */
  authItem?: string;
  /**
   * @remarks
   * Specifies whether to enable auto-binding. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  autoBind?: number;
  /**
   * @remarks
   * A value of true indicates that the pay-as-you-go and Serverless modules are automatically enabled before binding. This may incur fees and requires customer confirmation. In FUNCTION mode, enabling may be triggered even if there are no pods, as long as valid function bindings exist. Other modes require valid assets to be bound. Unbinding only does not trigger enabling. If this parameter is not specified or is set to false, the original behavior is maintained. This parameter cannot be used together with PreBind=1. If ServerlessOpening is returned, retry the binding later.
   */
  autoOpenServerless?: boolean;
  /**
   * @remarks
   * Specifies whether to bind all assets. Default value: **false**. Valid values:
   * 
   * - **true**: yes.
   * - **false**: no.
   * 
   * @example
   * false
   */
  bindAll?: boolean;
  /**
   * @remarks
   * The list of application IDs to bind.
   * 
   * > You can obtain the application IDs by calling the [ListMachineApps](~~ListMachineApps~~) operation.
   */
  bindAppList?: string[];
  /**
   * @remarks
   * The asset type to operate. Valid values:
   * - **INSTANCE**: instance.
   * - **APP**: application.
   * 
   * This parameter is required when you manage Serverless asset authorizations.
   * 
   * @example
   * APP
   */
  bindAssetType?: string;
  /**
   * @remarks
   * Specifies the MicroSandbox template IDs for TEMPLATE mode or the Function Compute (FC) function IDs of the current account for FUNCTION mode. Each ID can be up to 64 characters in length. You can bind a function even if it has no running instances. Subsequent instances inherit the authorization based on the AutoBind rule.
   */
  bindTemplateIdList?: string[];
  /**
   * @remarks
   * The list of asset UUIDs to bind.
   */
  bindUuidList?: string[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You must use different tokens for different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies the conditions for searching assets. This parameter is in JSON format. Pay attention to the case sensitivity when entering the parameter.
   * > You can search for assets by using conditions such as the instance ID, instance name, VPC ID, region, and public IP address. You can call the [DescribeCriteria](~~DescribeCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"vulStatus","value":"YES","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values: true: only prechecks the request and does not perform the actual operation. false: performs the actual operation.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies the logical relationship among multiple search conditions. Valid values:
   * - **OR**: indicates the logical **OR** relationship among multiple conditions.
   * - **AND**: indicates the logical **AND** relationship among multiple conditions.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * The NTM version code for pre-binding.
   * 
   * @example
   * level2
   */
  ntmVersion?: string;
  /**
   * @remarks
   * Specifies whether to perform a pre-bind operation. Valid values:
   * 
   * - **0**: no.
   * - **1**: yes.
   * 
   * 
   * > After pre-binding is enabled, the system automatically binds the corresponding version of authorizations to the specified server after the purchase is completed.
   * 
   * @example
   * 1
   */
  preBind?: number;
  /**
   * @remarks
   * The ID of the pre-bind order.
   * 
   * @example
   * 233016**0482
   */
  preBindOrderId?: number;
  /**
   * @remarks
   * The UID of the associated resource directory.
   * 
   * @example
   * 123456
   */
  resourceDirectoryUid?: number;
  /**
   * @remarks
   * The list of application IDs to unbind.
   * 
   * > You can obtain the application IDs by calling the [ListMachineApps](~~ListMachineApps~~) operation.
   */
  unBindAppList?: string[];
  /**
   * @remarks
   * Specifies the MicroSandbox template IDs to unbind and deactivate the corresponding continuous binding rules when BindAssetType is set to TEMPLATE. For FUNCTION mode, specifies the FC function IDs of the current customer. Each ID can be up to 64 characters in length. This unbinds the matched pods and stops subsequent authorization inheritance.
   */
  unBindTemplateIdList?: string[];
  /**
   * @remarks
   * The list of asset UUIDs to unbind.
   */
  unBindUuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      appCriteria: 'AppCriteria',
      authItem: 'AuthItem',
      autoBind: 'AutoBind',
      autoOpenServerless: 'AutoOpenServerless',
      bindAll: 'BindAll',
      bindAppList: 'BindAppList',
      bindAssetType: 'BindAssetType',
      bindTemplateIdList: 'BindTemplateIdList',
      bindUuidList: 'BindUuidList',
      clientToken: 'ClientToken',
      criteria: 'Criteria',
      dryRun: 'DryRun',
      logicalExp: 'LogicalExp',
      ntmVersion: 'NtmVersion',
      preBind: 'PreBind',
      preBindOrderId: 'PreBindOrderId',
      resourceDirectoryUid: 'ResourceDirectoryUid',
      unBindAppList: 'UnBindAppList',
      unBindTemplateIdList: 'UnBindTemplateIdList',
      unBindUuidList: 'UnBindUuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appCriteria: 'string',
      authItem: 'string',
      autoBind: 'number',
      autoOpenServerless: 'boolean',
      bindAll: 'boolean',
      bindAppList: { 'type': 'array', 'itemType': 'string' },
      bindAssetType: 'string',
      bindTemplateIdList: { 'type': 'array', 'itemType': 'string' },
      bindUuidList: { 'type': 'array', 'itemType': 'string' },
      clientToken: 'string',
      criteria: 'string',
      dryRun: 'boolean',
      logicalExp: 'string',
      ntmVersion: 'string',
      preBind: 'number',
      preBindOrderId: 'number',
      resourceDirectoryUid: 'number',
      unBindAppList: { 'type': 'array', 'itemType': 'string' },
      unBindTemplateIdList: { 'type': 'array', 'itemType': 'string' },
      unBindUuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.bindAppList)) {
      $dara.Model.validateArray(this.bindAppList);
    }
    if(Array.isArray(this.bindTemplateIdList)) {
      $dara.Model.validateArray(this.bindTemplateIdList);
    }
    if(Array.isArray(this.bindUuidList)) {
      $dara.Model.validateArray(this.bindUuidList);
    }
    if(Array.isArray(this.unBindAppList)) {
      $dara.Model.validateArray(this.unBindAppList);
    }
    if(Array.isArray(this.unBindTemplateIdList)) {
      $dara.Model.validateArray(this.unBindTemplateIdList);
    }
    if(Array.isArray(this.unBindUuidList)) {
      $dara.Model.validateArray(this.unBindUuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

