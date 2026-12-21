// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ManageAgentEntitlementsRequest extends $dara.Model {
  /**
   * @remarks
   * The entitlement operation. Valid values: QUERY, UPGRADE, and DOWNGRADE.
   * 
   * This parameter is required.
   * 
   * @example
   * QUERY
   */
  action?: string;
  /**
   * @remarks
   * The target edition. This parameter is required for upgrades and downgrades.
   * 
   * @example
   * PROFESSIONAL
   */
  edition?: string;
  /**
   * @remarks
   * The idempotency token. This parameter is required for upgrades and downgrades. Use the same value for retries of the same operation. The value must be 1 to 64 characters in length and can contain letters, digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * entitlement-change-001
   */
  operationId?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      edition: 'edition',
      operationId: 'operationId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      edition: 'string',
      operationId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

