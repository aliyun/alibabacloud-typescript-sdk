// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPersonalSourcesByObjectResponseBodySources extends $dara.Model {
  /**
   * @remarks
   * The pipeline description.
   * 
   * @example
   * user-data test user_data_test fa6c967-20260928141235
   */
  description?: string;
  /**
   * @remarks
   * The ID of the enterprise knowledge base directory, which recursively includes failed resources in subdirectories.
   * 
   * @example
   * root
   */
  directoryId?: string;
  /**
   * @remarks
   * The updated name of the filter view.
   * 
   * @example
   * openapi-personal-public-url-7vw69qzc
   */
  name?: string;
  /**
   * @remarks
   * The business travel scale of the integrated party.
   * 
   * @example
   * read:user,read:repo,write:repo,read:org,read:group
   */
  scope?: string;
  /**
   * @remarks
   * The ID of the data source.
   * 
   * @example
   * src-da170aem1hkj8qfor7ig
   */
  sourceId?: string;
  /**
   * @remarks
   * The type of the skill source.
   * 
   * @example
   * BUILTIN
   */
  sourceType?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * Stopped
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      directoryId: 'directoryId',
      name: 'name',
      scope: 'scope',
      sourceId: 'sourceId',
      sourceType: 'sourceType',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      directoryId: 'string',
      name: 'string',
      scope: 'string',
      sourceId: 'string',
      sourceType: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPersonalSourcesByObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * The requested resource does not exist
   */
  message?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The referenced sources. The key is the project name, and the value is the list of selected Logstores under the project, which is consistent with the structure submitted during creation. `["*"]` indicates all Logstores under the project. Otherwise, it is a list of exact Logstore names. If no source is referenced, an empty object `{}` is returned.
   */
  sources?: ListPersonalSourcesByObjectResponseBodySources[];
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      page: 'page',
      pageSize: 'pageSize',
      requestId: 'requestId',
      sources: 'sources',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      sources: { 'type': 'array', 'itemType': ListPersonalSourcesByObjectResponseBodySources },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

