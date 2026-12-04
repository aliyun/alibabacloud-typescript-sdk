// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSchemasResponseBodyDataSchemas extends $dara.Model {
  /**
   * @remarks
   * The comment of the schema.
   * 
   * @example
   * Schema containing sample data
   */
  comment?: string;
  /**
   * @remarks
   * The creation time of the schema. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  creationTime?: number;
  /**
   * @remarks
   * The last modification time of the schema. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  modifiedTime?: number;
  /**
   * @remarks
   * The name of the schema.
   * 
   * @example
   * example_schema
   */
  name?: string;
  /**
   * @remarks
   * The account identifier of the object owner.
   * 
   * @example
   * 1234567890123456
   */
  owner?: string;
  /**
   * @remarks
   * The name of the target MaxCompute project.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The type of the schema.
   * 
   * @example
   * MANAGED
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      creationTime: 'creationTime',
      modifiedTime: 'modifiedTime',
      name: 'name',
      owner: 'owner',
      projectName: 'projectName',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      creationTime: 'number',
      modifiedTime: 'number',
      name: 'string',
      owner: 'string',
      projectName: 'string',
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

export class ListSchemasResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor for the next page. An empty value indicates that there are no more pages for the current query.
   * 
   * @example
   * example_next_marker
   */
  marker?: string;
  /**
   * @remarks
   * The number of entries returned on the current page.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The list of schemas on the current page.
   */
  schemas?: ListSchemasResponseBodyDataSchemas[];
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      schemas: 'schemas',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      schemas: { 'type': 'array', 'itemType': ListSchemasResponseBodyDataSchemas },
    };
  }

  validate() {
    if(Array.isArray(this.schemas)) {
      $dara.Model.validateArray(this.schemas);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSchemasResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of schemas on the current page and the pagination information.
   */
  data?: ListSchemasResponseBodyData;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListSchemasResponseBodyData,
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

