// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BindAuthToMachineRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the authorization version of the asset. Valid values:
   * - **6**: Anti-virus Edition.
   * - **5**: Premium Edition.
   * - **3**: Enterprise Edition.
   * - **7**: Ultimate Edition.
   * - **10**: Value-added Service Edition.
   * 
   * @example
   * 6
   */
  authVersion?: number;
  /**
   * @remarks
   * Specifies whether to enable automatic binding. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 1
   */
  autoBind?: number;
  /**
   * @remarks
   * The collection of UUIDs to be bound.
   * 
   * > **Bind** and **UnBind** cannot be left empty at the same time.
   */
  bind?: string[];
  /**
   * @remarks
   * Specifies whether to bind all assets. Default value: **false**. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  bindAll?: boolean;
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
   * Specifies the conditions for searching assets. This parameter is in JSON format and is case-sensitive.
   * > You can search for assets by using conditions such as the instance ID, instance name, VPC ID, region, and public IP address of the asset. You can call the [DescribeCriteria](~~DescribeCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"riskStatus","value":"YES"},{"name":"internetIp","value":"1.2.XX.XX"}]
   */
  criteria?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. A value of true indicates that only the request is checked and the actual operation is not performed. A value of false indicates that the request is normally executed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether the operation is a pre-binding operation. Valid values:
   * 
   * - **0**: No.
   * - **1**: Yes.
   * 
   * 
   * > After you enable pre-binding, the system automatically binds the corresponding version of authorization licenses to the specified servers after the purchase is completed.
   * 
   * @example
   * 1
   */
  isPreBind?: number;
  /**
   * @remarks
   * Specifies the logical relationship among multiple search conditions. Default value: **OR**. Valid values:
   * - **OR**: The conditions have an **OR** logical relationship.
   * - **AND**: The conditions have an **AND** logical relationship.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * Specifies the order version associated with the pre-binding operation. Valid values:
   * 
   * - **level7**: Anti-virus Edition.
   * - **level3**: Premium Edition.
   * - **level2**: Enterprise Edition.
   * - **level8**: Ultimate Edition.
   * - **level10**: Value-added services only.
   * 
   * @example
   * level2
   */
  ntmVersion?: string;
  /**
   * @remarks
   * The order ID associated with the pre-binding operation.
   * 
   * @example
   * 233016**0482
   */
  preBindOrderId?: number;
  /**
   * @remarks
   * The product code, which specifies the product for which the authorization is bound. For example, EDR indicates that the EDR authorization is bound.
   * 
   * @example
   * EDR
   */
  productCode?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 16670360956*****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The collection of UUIDs to be unbound.
   * > **Bind** and **UnBind** cannot be left empty at the same time.
   */
  unBind?: string[];
  static names(): { [key: string]: string } {
    return {
      authVersion: 'AuthVersion',
      autoBind: 'AutoBind',
      bind: 'Bind',
      bindAll: 'BindAll',
      clientToken: 'ClientToken',
      criteria: 'Criteria',
      dryRun: 'DryRun',
      isPreBind: 'IsPreBind',
      logicalExp: 'LogicalExp',
      ntmVersion: 'NtmVersion',
      preBindOrderId: 'PreBindOrderId',
      productCode: 'ProductCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      unBind: 'UnBind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authVersion: 'number',
      autoBind: 'number',
      bind: { 'type': 'array', 'itemType': 'string' },
      bindAll: 'boolean',
      clientToken: 'string',
      criteria: 'string',
      dryRun: 'boolean',
      isPreBind: 'number',
      logicalExp: 'string',
      ntmVersion: 'string',
      preBindOrderId: 'number',
      productCode: 'string',
      resourceDirectoryAccountId: 'number',
      unBind: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.bind)) {
      $dara.Model.validateArray(this.bind);
    }
    if(Array.isArray(this.unBind)) {
      $dara.Model.validateArray(this.unBind);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

