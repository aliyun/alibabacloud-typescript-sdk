// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class BatchSaveDataPermissionCustomerIdentitiesRequestBindings extends $dara.Model {
  /**
   * @remarks
   * The business system user ID. The user ID in the target business system. In MaxCompute or DLF scenarios, you can pass the execution RAM role name or ARN. If this parameter is omitted or an empty string is passed, the binding is cleared.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * The enterprise email address. Specify exactly one of this parameter, EmployeeId, or PrincipalId. Identifies the member by the unique enterprise email address associated within the tenant.
   * 
   * @example
   * zhangsan@example.com
   */
  email?: string;
  /**
   * @remarks
   * The enterprise employee ID. Specify exactly one of this parameter, Email, or PrincipalId. Identifies the member by the unique enterprise employee ID associated within the tenant.
   * 
   * @example
   * 084102
   */
  employeeId?: string;
  /**
   * @remarks
   * The principal ID. Specify exactly one of this parameter, EmployeeId, or Email. This parameter serves as the ultimate fallback identifier. It represents the stable principal_id of the member in ADA or the Alibaba Cloud RAM principal ID.
   * 
   * @example
   * ada-1000000000000001
   */
  principalId?: string;
  /**
   * @remarks
   * The principal type. This parameter is optional. Default value: User. Valid values: User and RamRole. RamRole can only be used with PrincipalId.
   * 
   * @example
   * User
   */
  principalType?: string;
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      email: 'Email',
      employeeId: 'EmployeeId',
      principalId: 'PrincipalId',
      principalType: 'PrincipalType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      email: 'string',
      employeeId: 'string',
      principalId: 'string',
      principalType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchSaveDataPermissionCustomerIdentitiesRequest extends $dara.Model {
  /**
   * @remarks
   * The identity mapping list. This parameter is required and must be a JSON array containing 1 to 500 items. Each item includes principal_type, principal_id, and customer_user_id. An empty string for customer_user_id indicates that the binding is cleared.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"EmployeeId":"084102","CustomerUserId":"emp_001"},{"Email":"lisi@example.com","CustomerUserId":"emp_002"}]
   */
  bindings?: BatchSaveDataPermissionCustomerIdentitiesRequestBindings[];
  /**
   * @remarks
   * The connector ID. Specify either this parameter or IntegrationId.
   * 
   * @example
   * conn_01j8example001
   */
  connectorId?: string;
  /**
   * @remarks
   * The permission integration ID. Specify either this parameter or ConnectorId.
   * 
   * @example
   * dpint_01j8example001
   */
  integrationId?: string;
  /**
   * @remarks
   * The business identity system ID. This parameter is optional. If omitted, the default business identity system of the current database is used.
   * 
   * @example
   * dpus_01j8example001
   */
  userSourceId?: string;
  static names(): { [key: string]: string } {
    return {
      bindings: 'Bindings',
      connectorId: 'ConnectorId',
      integrationId: 'IntegrationId',
      userSourceId: 'UserSourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindings: { 'type': 'array', 'itemType': BatchSaveDataPermissionCustomerIdentitiesRequestBindings },
      connectorId: 'string',
      integrationId: 'string',
      userSourceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.bindings)) {
      $dara.Model.validateArray(this.bindings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

