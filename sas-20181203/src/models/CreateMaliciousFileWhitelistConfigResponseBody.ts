// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMaliciousFileWhitelistConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of assets to which the rule takes effect.
   * > This field has a value only when TargetType is set to SELECTION_KEY.
   * 
   * @example
   * 1
   */
  count?: string;
  /**
   * @remarks
   * The alert name. Valid values:
   * - ALL: all alert types.
   * 
   * @example
   * ALL
   */
  eventName?: string;
  /**
   * @remarks
   * The whitelisted field.
   * 
   * @example
   * fileMd5
   */
  field?: string;
  /**
   * @remarks
   * The whitelisted field value.
   * 
   * @example
   * b2cf9747ee49d8d9b105cf16e078cc16
   */
  fieldValue?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1671607025000
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 1671607025000
   */
  gmtModified?: string;
  /**
   * @remarks
   * The rule ID.
   * 
   * @example
   * 1
   */
  id?: string;
  /**
   * @remarks
   * The rule evaluation operator. Valid values:
   * - strEqual: string equality.
   * 
   * @example
   * strEqual
   */
  operator?: string;
  /**
   * @remarks
   * The business source. Valid values:
   * - agentless: agentless detection.
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The target type for the rule to take effect. Valid values:
   * - ALL: all assets.
   * - SELECTION_KEY: assets selected by using the asset selection component.
   * 
   * @example
   * ALL
   */
  targetType?: string;
  /**
   * @remarks
   * The target scope. Valid values:
   * - ALL: all assets.
   * - Other values: the key of the asset scope selected by using the asset selection component.
   * 
   * @example
   * ALL
   */
  targetValue?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      eventName: 'EventName',
      field: 'Field',
      fieldValue: 'FieldValue',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      operator: 'Operator',
      source: 'Source',
      targetType: 'TargetType',
      targetValue: 'TargetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'string',
      eventName: 'string',
      field: 'string',
      fieldValue: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'string',
      operator: 'string',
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

export class CreateMaliciousFileWhitelistConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: CreateMaliciousFileWhitelistConfigResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A4EB8B1C-1DEC-5E18-BCD0-XXXXXXXXX
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. Valid values:
   * - **true**: The call was successful.
   * - **false**: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateMaliciousFileWhitelistConfigResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

