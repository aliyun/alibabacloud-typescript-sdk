// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchSaveDataPermissionCustomerIdentitiesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The identity mapping list. This parameter is required and must be a JSON array containing 1 to 500 items. Each item includes principal_type, principal_id, and customer_user_id. An empty string for customer_user_id indicates that the binding is cleared.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"EmployeeId":"084102","CustomerUserId":"emp_001"},{"Email":"lisi@example.com","CustomerUserId":"emp_002"}]
   */
  bindingsShrink?: string;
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
      bindingsShrink: 'Bindings',
      connectorId: 'ConnectorId',
      integrationId: 'IntegrationId',
      userSourceId: 'UserSourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindingsShrink: 'string',
      connectorId: 'string',
      integrationId: 'string',
      userSourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

