// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOutbounNumListResponseBodyDataNum extends $dara.Model {
  /**
   * @remarks
   * The description of the caller number, which indicates the location information.
   * 
   * @example
   * Hangzhou, Zhejiang
   */
  description?: string;
  /**
   * @remarks
   * The type of the caller number. Valid values:
   * 
   * - **1**: number.
   * - **2**: number group.
   * 
   * @example
   * 1
   */
  type?: number;
  /**
   * @remarks
   * The caller number.
   * 
   * @example
   * 07512234****
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      type: 'number',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOutbounNumListResponseBodyDataNumGroup extends $dara.Model {
  /**
   * @remarks
   * The description of the number group, which indicates the name of the number group.
   * 
   * @example
   * Jella
   */
  description?: string;
  /**
   * @remarks
   * The type of the number group. Valid values:
   * 
   * - **1**: number.
   * - **2**: number group.
   * 
   * @example
   * 2
   */
  type?: number;
  /**
   * @remarks
   * The ID of the number group.
   * 
   * @example
   * 7688****
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      type: 'number',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOutbounNumListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The information about the caller numbers.
   */
  num?: GetOutbounNumListResponseBodyDataNum[];
  /**
   * @remarks
   * The information about the number groups.
   */
  numGroup?: GetOutbounNumListResponseBodyDataNumGroup[];
  static names(): { [key: string]: string } {
    return {
      num: 'Num',
      numGroup: 'NumGroup',
    };
  }

  static types(): { [key: string]: any } {
    return {
      num: { 'type': 'array', 'itemType': GetOutbounNumListResponseBodyDataNum },
      numGroup: { 'type': 'array', 'itemType': GetOutbounNumListResponseBodyDataNumGroup },
    };
  }

  validate() {
    if(Array.isArray(this.num)) {
      $dara.Model.validateArray(this.num);
    }
    if(Array.isArray(this.numGroup)) {
      $dara.Model.validateArray(this.numGroup);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOutbounNumListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The information about the number list.
   */
  data?: GetOutbounNumListResponseBodyData;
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
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EE338D98-9BD3-4413-B165
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call was successful.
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
      data: GetOutbounNumListResponseBodyData,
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

