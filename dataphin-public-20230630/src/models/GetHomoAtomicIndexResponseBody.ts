// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHomoAtomicIndexResponseBodyDataDerivedAtomicIndexGroups extends $dara.Model {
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
   * The list of atomic metric IDs in the current source table group. Call GetAtomicIndex for each ID to query details.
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

export class GetHomoAtomicIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The groups of homologous atomic metrics divided by source logical tables.
   */
  derivedAtomicIndexGroups?: GetHomoAtomicIndexResponseBodyDataDerivedAtomicIndexGroups[];
  static names(): { [key: string]: string } {
    return {
      derivedAtomicIndexGroups: 'DerivedAtomicIndexGroups',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedAtomicIndexGroups: { 'type': 'array', 'itemType': GetHomoAtomicIndexResponseBodyDataDerivedAtomicIndexGroups },
    };
  }

  validate() {
    if(Array.isArray(this.derivedAtomicIndexGroups)) {
      $dara.Model.validateArray(this.derivedAtomicIndexGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHomoAtomicIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. A value of OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The query result of homologous atomic metrics.
   */
  data?: GetHomoAtomicIndexResponseBodyData;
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
      data: GetHomoAtomicIndexResponseBodyData,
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

