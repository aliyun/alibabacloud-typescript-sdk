// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIndicesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the knowledge base, which is the `Data.Id` value returned by the CreateIndex operation.
   * 
   * @example
   * otoru9xxxx
   */
  indexId?: string;
  /**
   * @remarks
   * The name of the knowledge base. You can search for a knowledge base by name. The name must be 1 to 20 characters in length and can contain Unicode letters, including English letters, Chinese characters, and digits. It can also contain colons (:), underscores (_), periods (.), and hyphens (-).
   * 
   * Default value: empty. An empty value indicates that all knowledge bases in the specified workspace are queried.
   * 
   * @example
   * idx_status_score
   */
  indexName?: string;
  /**
   * @remarks
   * The page number to query. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The number of knowledge bases to return on each page in a paged query. There is no maximum limit for paging.
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  static names(): { [key: string]: string } {
    return {
      indexId: 'IndexId',
      indexName: 'IndexName',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      indexId: 'string',
      indexName: 'string',
      pageNumber: 'string',
      pageSize: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

