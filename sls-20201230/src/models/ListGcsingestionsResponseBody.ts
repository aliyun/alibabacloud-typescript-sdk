// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GCSIngestion } from "./Gcsingestion";


export class ListGCSIngestionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of tasks returned on the current page.
   * 
   * @example
   * 100
   */
  count?: number;
  /**
   * @remarks
   * The task configuration details.
   */
  results?: GCSIngestion[];
  /**
   * @remarks
   * The total number of tasks that match the query conditions.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'count',
      results: 'results',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      results: { 'type': 'array', 'itemType': GCSIngestion },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

