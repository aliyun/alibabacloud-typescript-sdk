// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ManageAgentEntitlementsRequest extends $dara.Model {
  /**
   * @remarks
   * The entitlement operation. Valid values: `QUERY` (query), `UPGRADE` (upgrade), and `DOWNGRADE` (downgrade).
   * 
   * This parameter is required.
   * 
   * @example
   * QUERY
   */
  action?: string;
  /**
   * @remarks
   * The target edition. Required for upgrades and downgrades.
   * 
   * @example
   * PROFESSIONAL
   */
  edition?: string;
  /**
   * @remarks
   * The idempotency key. Required for upgrades and downgrades. Retries for the same operation must reuse the original value. The value must be 1 to 64 characters in length and can contain letters, digits, periods (.), underscores (_), and hyphens (-).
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

