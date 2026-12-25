// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutIncidentCommandResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business return value of the command. The specific content varies depending on the command. When the `CLAIM` command is executed successfully, the value is a JSON string that contains the updated event information.
   * 
   * @example
   * "{\"incidentUuid\":\"incident-0123456789abcdefghijklmno3-1j8abcde0\",\"state\":\"acknowledged\"}"
   */
  data?: any;
  /**
   * @remarks
   * The results returned on the current page for a list query command. When the `LIST_INCIDENTS` command is executed, this field contains the event records on the current page that match the query conditions.
   */
  dataList?: any[];
  /**
   * @remarks
   * The maximum number of entries to return per page during paging in the current paged query. When the `LIST_INCIDENTS` command is executed, the default value is 20 if no positive integer is specified, and the maximum value is 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The cursor used to continue paging in a paged query. For example, when the `LIST_INCIDENTS` command is executed, you can pass the cursor returned in the response to the `commandContent.nextToken` field of the same query to request subsequent results.
   * 
   * @example
   * ZXhhbXBsZS1wYWdlLWN1cnNvcg==
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 123e4567-e89b-42d3-a456-426614174000
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records that match the conditional criteria during paging in a paged query.
   * 
   * @example
   * 42
   */
  totalLong?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      dataList: 'dataList',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalLong: 'totalLong',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'any',
      dataList: { 'type': 'array', 'itemType': 'any' },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalLong: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataList)) {
      $dara.Model.validateArray(this.dataList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

