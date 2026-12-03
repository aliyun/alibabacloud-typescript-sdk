// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResourcesResponseBodyDataResources extends $dara.Model {
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * File type resource
   */
  comment?: string;
  /**
   * @remarks
   * The Base64-encoded 128-bit MD5 hash of the HTTP request body.
   * 
   * @example
   * MACiECZtnLiNkNS1v5****=1
   */
  contentMD5?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1792552276000
   */
  creationTime?: number;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * res_1
   */
  displayName?: string;
  /**
   * @remarks
   * The time when the resource was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1681798505000
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * The user who last updated the resource.
   * 
   * @example
   * ALIYUN$xxx@test.aliyunid.com
   */
  lastUpdator?: string;
  /**
   * @remarks
   * The name of the resource.
   * 
   * @example
   * res_1
   */
  name?: string;
  /**
   * @remarks
   * The owner of the resource.
   * 
   * @example
   * 1265860483008101
   */
  owner?: string;
  /**
   * @remarks
   * The schema to which the resource belongs.
   * 
   * @example
   * schemaA
   */
  schema?: string;
  /**
   * @remarks
   * The size.
   * 
   * @example
   * 10
   */
  size?: number;
  /**
   * @remarks
   * The type of the resource.
   * 
   * @example
   * file
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      contentMD5: 'contentMD5',
      creationTime: 'creationTime',
      displayName: 'displayName',
      lastModifiedTime: 'lastModifiedTime',
      lastUpdator: 'lastUpdator',
      name: 'name',
      owner: 'owner',
      schema: 'schema',
      size: 'size',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      contentMD5: 'string',
      creationTime: 'number',
      displayName: 'string',
      lastModifiedTime: 'number',
      lastUpdator: 'string',
      name: 'string',
      owner: 'string',
      schema: 'string',
      size: 'number',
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

export class ListResourcesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies the marker after which results are returned in alphabetical order.
   * 
   * @example
   * ZmN0X21vbnRoX3Rhb2Jhb19pbmRleCE=
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of results to return per page.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  /**
   * @remarks
   * The list of resources.
   */
  resources?: ListResourcesResponseBodyDataResources[];
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
      resources: 'resources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
      resources: { 'type': 'array', 'itemType': ListResourcesResponseBodyDataResources },
    };
  }

  validate() {
    if(Array.isArray(this.resources)) {
      $dara.Model.validateArray(this.resources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListResourcesResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc3b4ae16685836687916212e7850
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
      data: ListResourcesResponseBodyData,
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

