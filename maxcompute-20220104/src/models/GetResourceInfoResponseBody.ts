// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetResourceInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The comment of the resource.
   * 
   * @example
   * Sample function dependency
   */
  comment?: string;
  /**
   * @remarks
   * The MD5 digest of the file resource content.
   * 
   * @example
   * d41d8cd98f00b204e9800998ecf8427e
   */
  contentMD5?: string;
  /**
   * @remarks
   * The time when the resource was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  creationTime?: number;
  /**
   * @remarks
   * The display name, which consists of the project name, schema name, and resource name.
   * 
   * @example
   * EXAMPLE_PROJECT.EXAMPLE_SCHEMA.example.jar
   */
  displayName?: string;
  /**
   * @remarks
   * The time when the resource was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * The account identifier of the user who last updated the resource.
   * 
   * @example
   * 1234567890123456
   */
  lastUpdator?: string;
  /**
   * @remarks
   * The name of the resource.
   * 
   * @example
   * example.jar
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
   * The name of the schema.
   * 
   * @example
   * example_schema
   */
  schema?: string;
  /**
   * @remarks
   * The size of the resource, in bytes.
   * 
   * @example
   * 1024
   */
  size?: number;
  /**
   * @remarks
   * The resource type. The example indicates a JAR resource.
   * 
   * @example
   * JAR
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

export class GetResourceInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The metadata of the resource.
   */
  data?: GetResourceInfoResponseBodyData;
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
   * The HTTP status code returned for an error response. The example indicates a parameter validation failure.
   * 
   * @example
   * 400
   */
  httpCode?: number;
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
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetResourceInfoResponseBodyData,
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

