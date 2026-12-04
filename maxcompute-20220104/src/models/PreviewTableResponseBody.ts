// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PreviewTableResponseBodyDataRows extends $dara.Model {
  /**
   * @remarks
   * The values in the current row arranged in column order.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewTableResponseBodyDataTableColumnInfo extends $dara.Model {
  /**
   * @remarks
   * The comment of the column.
   * 
   * @example
   * City name
   */
  comment?: string;
  /**
   * @remarks
   * The data security label of the column.
   * 
   * @example
   * 0
   */
  label?: string;
  /**
   * @remarks
   * The name of the column.
   * 
   * @example
   * city
   */
  name?: string;
  /**
   * @remarks
   * The data type of the column.
   * 
   * @example
   * STRING
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      label: 'label',
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      label: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the target table.
   * 
   * @example
   * example_table
   */
  name?: string;
  /**
   * @remarks
   * The data rows returned for this preview.
   */
  rows?: PreviewTableResponseBodyDataRows[];
  /**
   * @remarks
   * The column definitions returned in the order they appear in the table.
   */
  tableColumnInfo?: PreviewTableResponseBodyDataTableColumnInfo[];
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      rows: 'rows',
      tableColumnInfo: 'tableColumnInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      rows: { 'type': 'array', 'itemType': PreviewTableResponseBodyDataRows },
      tableColumnInfo: { 'type': 'array', 'itemType': PreviewTableResponseBodyDataTableColumnInfo },
    };
  }

  validate() {
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    if(Array.isArray(this.tableColumnInfo)) {
      $dara.Model.validateArray(this.tableColumnInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PreviewTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The table preview result, including the table name, column definitions, and data rows.
   */
  data?: PreviewTableResponseBodyData;
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * projectName cannot be empty
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code returned for an error response. An example is a parameter validation failure.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request. You can use this ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: PreviewTableResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

