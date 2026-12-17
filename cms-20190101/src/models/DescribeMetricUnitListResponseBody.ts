// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricUnitListResponseBodyResultDescription extends $dara.Model {
  /**
   * @remarks
   * The Chinese description.
   * 
   * @example
   * 秒
   */
  cn?: string;
  /**
   * @remarks
   * The Chinese display name.
   * 
   * @example
   * 是
   */
  displayNameCn?: string;
  /**
   * @remarks
   * The English description.
   * 
   * @example
   * second
   */
  en?: string;
  static names(): { [key: string]: string } {
    return {
      cn: 'Cn',
      displayNameCn: 'DisplayNameCn',
      en: 'En',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cn: 'string',
      displayNameCn: 'string',
      en: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMetricUnitListResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The conversion relationships supported by the current metric unit. The key is the name of the target unit, and the value is the numerical conversion factor. Divide the value in the current unit by this factor to obtain the value in the target unit.
   * 
   * @example
   * {"s":1.0,"minute":60.0}
   */
  conversions?: { [key: string]: any };
  /**
   * @remarks
   * The description.
   */
  description?: DescribeMetricUnitListResponseBodyResultDescription;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * Name
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      conversions: 'Conversions',
      description: 'Description',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversions: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      description: DescribeMetricUnitListResponseBodyResultDescription,
      name: 'string',
    };
  }

  validate() {
    if(this.conversions) {
      $dara.Model.validateMap(this.conversions);
    }
    if(this.description && typeof (this.description as any).validate === 'function') {
      (this.description as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMetricUnitListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 131DD9C8-9A32-4428-AD2E-4E3013B6E3A7
   */
  requestId?: string;
  /**
   * @remarks
   * The returned result.
   */
  result?: DescribeMetricUnitListResponseBodyResult[];
  /**
   * @remarks
   * Indicates whether the operation is successful. Valid values:
   * - true: Successful.
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      result: 'Result',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      result: { 'type': 'array', 'itemType': DescribeMetricUnitListResponseBodyResult },
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

