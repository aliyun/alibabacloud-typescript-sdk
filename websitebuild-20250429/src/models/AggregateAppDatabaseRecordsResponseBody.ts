// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAppDatabaseRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The grouping and aggregation results. Each row contains the grouping fields and the metrics named by the Alias parameter.
   */
  rows?: { [key: string]: any }[];
  /**
   * @remarks
   * The list of available values summarized by product specification name.
   */
  specs?: { [key: string]: any }[];
  /**
   * @remarks
   * The list of distinct values for the specified field.
   */
  values?: any[];
  static names(): { [key: string]: string } {
    return {
      rows: 'Rows',
      specs: 'Specs',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rows: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      specs: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      values: { 'type': 'array', 'itemType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAppDatabaseRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * SITE_ACCESS_DENIED
   */
  code?: string;
  /**
   * @remarks
   * The aggregation results of the site content records.
   */
  data?: AggregateAppDatabaseRecordsResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * You do not have permissions to access the target site
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 2BF206B1-8ACB-48D1-9578-3BEF56881FC9
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. For batch operations, also check the processing result of each record.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: AggregateAppDatabaseRecordsResponseBodyData,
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

