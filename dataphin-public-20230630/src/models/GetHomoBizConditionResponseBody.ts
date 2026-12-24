// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHomoBizConditionResponseBodyDataDerivedBizConditionGroups extends $dara.Model {
  /**
   * @remarks
   * The name of the source table.
   * 
   * @example
   * fct_c21c3ac0af
   */
  groupKey?: string;
  /**
   * @remarks
   * The list of homogenous business condition IDs corresponding to the current source logical table.
   */
  ids?: number[];
  static names(): { [key: string]: string } {
    return {
      groupKey: 'GroupKey',
      ids: 'Ids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupKey: 'string',
      ids: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHomoBizConditionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The homogenous business condition groups divided by source logical table.
   */
  derivedBizConditionGroups?: GetHomoBizConditionResponseBodyDataDerivedBizConditionGroups[];
  static names(): { [key: string]: string } {
    return {
      derivedBizConditionGroups: 'DerivedBizConditionGroups',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedBizConditionGroups: { 'type': 'array', 'itemType': GetHomoBizConditionResponseBodyDataDerivedBizConditionGroups },
    };
  }

  validate() {
    if(Array.isArray(this.derivedBizConditionGroups)) {
      $dara.Model.validateArray(this.derivedBizConditionGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHomoBizConditionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. A value of OK indicates that the request is normal.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The query result of homogenous business conditions, which includes business condition groups divided by source logical table.
   */
  data?: GetHomoBizConditionResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the backend.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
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
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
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
      data: GetHomoBizConditionResponseBodyData,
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

