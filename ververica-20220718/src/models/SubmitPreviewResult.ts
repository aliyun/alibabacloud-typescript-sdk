// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { TableSchema } from "./TableSchema";


export class SubmitPreviewResult extends $dara.Model {
  /**
   * @remarks
   * The query ID.
   * 
   * @example
   * query-1
   */
  queryId?: string;
  /**
   * @remarks
   * session id
   * 
   * @example
   * session-1
   */
  sessionId?: string;
  /**
   * @remarks
   * The list of result table schemas returned by the SQL query preview.
   */
  tableSchemas?: TableSchema[];
  static names(): { [key: string]: string } {
    return {
      queryId: 'queryId',
      sessionId: 'sessionId',
      tableSchemas: 'tableSchemas',
    };
  }

  static types(): { [key: string]: any } {
    return {
      queryId: 'string',
      sessionId: 'string',
      tableSchemas: { 'type': 'array', 'itemType': TableSchema },
    };
  }

  validate() {
    if(Array.isArray(this.tableSchemas)) {
      $dara.Model.validateArray(this.tableSchemas);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

