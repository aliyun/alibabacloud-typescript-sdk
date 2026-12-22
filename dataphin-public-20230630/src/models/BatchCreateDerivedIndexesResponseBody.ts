// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchCreateDerivedIndexesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The ID of the newly created derived metric for this item. It can be used individually for UpdateDerivedIndex, or aggregated into DerivedIndexIdList to call SubmitDerivedIndex.
   * 
   * @example
   * 223556
   */
  derivedIndexId?: number;
  /**
   * @remarks
   * The ID of the aggregate table to which this item belongs. Multiple items may share the same aggregate table. Pass this value to the ModelId parameter of GetSummaryTable. Do not put it into DerivedIndexIdList.
   * 
   * @example
   * 223553
   */
  domainSummaryId?: number;
  static names(): { [key: string]: string } {
    return {
      derivedIndexId: 'DerivedIndexId',
      domainSummaryId: 'DomainSummaryId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedIndexId: 'number',
      domainSummaryId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateDerivedIndexesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The items. The order corresponds one-to-one with Command.Items, matching by the same index starting from the first element.
   */
  items?: BatchCreateDerivedIndexesResponseBodyDataItems[];
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': BatchCreateDerivedIndexesResponseBodyDataItems },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateDerivedIndexesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The mapping between the created derived metrics and their corresponding aggregate tables.
   */
  data?: BatchCreateDerivedIndexesResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. The business success depends on Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, use Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when troubleshooting API errors. It cannot be used as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. If the value is true, read Data.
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
      data: BatchCreateDerivedIndexesResponseBodyData,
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

