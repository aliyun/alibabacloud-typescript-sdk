// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDashboardExecutionResultResponseBodyColumns extends $dara.Model {
  /**
   * @remarks
   * The name of the query result column.
   * 
   * @example
   * revenue
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the cells in this column can be `null`.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * The physical type of the column. Valid values: `STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`, and `DATETIME`.
   * 
   * @example
   * DECIMAL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      nullable: 'Nullable',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      nullable: 'boolean',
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

export class GetDashboardExecutionResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ordered array of column metadata for the result set, including `Name`, `Type`, and `Nullable`. The order matches the cell order in each row of `Rows`.
   * 
   * @example
   * [{"Name":"dt","Type":"DATE","Nullable":false},{"Name":"revenue","Type":"DECIMAL","Nullable":false}]
   */
  columns?: GetDashboardExecutionResultResponseBodyColumns[];
  /**
   * @remarks
   * The opaque pagination token for the next page. This parameter is empty or not returned when all rows have been read.
   * 
   * @example
   * eyJrIjoicmVzdWx0In0.0123456789abcdef012345
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identity of the request, used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The serialized two-dimensional JSON array string of the result rows for the current page. Each cell is a string, number, Boolean, or `null`. `DECIMAL` values are uniformly output as strings.
   * 
   * @example
   * [["2026-11-19","128450.5"],["2026-11-20","135210.0"]]
   */
  rows?: string;
  /**
   * @remarks
   * The total number of rows in the result set for this query.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      columns: 'Columns',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      rows: 'Rows',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': GetDashboardExecutionResultResponseBodyColumns },
      nextToken: 'string',
      requestId: 'string',
      rows: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

