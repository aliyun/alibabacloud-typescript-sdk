// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMaliciousFileWhitelistConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The alert name. Valid values:
   * - ALL: All alerts.
   * 
   * @example
   * ALL
   */
  eventName?: string;
  /**
   * @remarks
   * The field used to determine the whitelist for sensitive file alerts.
   * 
   * @example
   * fileMd5
   */
  field?: string;
  /**
   * @remarks
   * The expected field value to be whitelisted.
   * 
   * @example
   * b2cf9747ee49d8d9b105cf16e078cc16
   */
  fieldValue?: string;
  /**
   * @remarks
   * The operator used for rule evaluation. Valid values:
   * - strEqual: String equality.
   * 
   * @example
   * strEqual
   */
  operator?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * whitelist
   */
  remark?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The business source. Valid values:
   * - agentless: Agentless detection.
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The target type to which the rule applies. Valid values:
   * - ALL: All assets.
   * - SELECTION_KEY: Assets selected by using the asset selection component.
   * 
   * @example
   * ALL
   */
  targetType?: string;
  /**
   * @remarks
   * The target scope. Valid values:
   * - ALL: All assets.
   * - Other values: The key of the asset scope selected by using the asset selection component.
   * 
   * @example
   * ALL
   */
  targetValue?: string;
  static names(): { [key: string]: string } {
    return {
      eventName: 'EventName',
      field: 'Field',
      fieldValue: 'FieldValue',
      operator: 'Operator',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
      targetType: 'TargetType',
      targetValue: 'TargetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventName: 'string',
      field: 'string',
      fieldValue: 'string',
      operator: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      source: 'string',
      targetType: 'string',
      targetValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

