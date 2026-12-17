// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListObjectsResponseBodyContents extends $dara.Model {
  /**
   * @remarks
   * The ETag that is generated when the object is created to identify the object content.
   * 
   * - For an object created by a PutObject request, the ETag value is the MD5 hash of the object content.
   * 
   * - For an object created by other methods, the ETag value is the UUID of the object content.
   * 
   * - You can use the ETag value to check whether the object content has changed. Do not use the ETag value as the MD5 hash to verify data integrity.
   * 
   * @example
   * 5B3C1A2E053D763E1B002CC607C5****
   */
  ETag?: string;
  /**
   * @remarks
   * The name of the object.
   * 
   * @example
   * ceshi.txt1617853706546
   */
  key?: string;
  /**
   * @remarks
   * The time when the object was last modified.
   * 
   * @example
   * 2021-04-08T03:48:47.488Z
   */
  lastModified?: string;
  /**
   * @remarks
   * The size of the object in bytes.
   * 
   * @example
   * 15
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      ETag: 'ETag',
      key: 'Key',
      lastModified: 'LastModified',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ETag: 'string',
      key: 'string',
      lastModified: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListObjectsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the bucket.
   * 
   * @example
   * test
   */
  bucketName?: string;
  /**
   * @remarks
   * The common prefixes. If the Delimiter parameter is specified in the request, the response contains the CommonPrefixes element. This element indicates a collection of object names that share the same prefix up to the delimiter.
   */
  commonPrefixes?: string[];
  /**
   * @remarks
   * The list of object metadata.
   */
  contents?: ListObjectsResponseBodyContents[];
  /**
   * @remarks
   * The continuation token used for the current listing operation.
   * 
   * @example
   * test1.txt
   */
  continuationToken?: string;
  /**
   * @remarks
   * The character used to group object names.
   * 
   * @example
   * /
   */
  delimiter?: string;
  /**
   * @remarks
   * The encoding type used in the response.
   * 
   * @example
   * N/A
   */
  encodingType?: string;
  /**
   * @remarks
   * Indicates whether the listing is truncated.
   * 
   * - **false**: The listing is not truncated.
   * 
   * - **true**: The listing is truncated.
   * 
   * @example
   * true
   */
  isTruncated?: boolean;
  /**
   * @remarks
   * The number of keys returned in the current request.
   * 
   * @example
   * 10
   */
  keyCount?: number;
  /**
   * @remarks
   * The starting point for the current listing.
   * 
   * @example
   * ceshi.txt1617853707991
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of objects to list.
   * 
   * @example
   * 10
   */
  maxKeys?: number;
  /**
   * @remarks
   * The continuation token for the next listing.
   * 
   * @example
   * CgJiYw--
   */
  nextContinuationToken?: string;
  /**
   * @remarks
   * The starting point for the next listing.
   * 
   * @example
   * ceshi.txt1617853707991
   */
  nextMarker?: string;
  /**
   * @remarks
   * The prefix of the current query result.
   * 
   * @example
   * b
   */
  prefix?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4833C4AC-9396-458C-8F25-1D701334E560
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      commonPrefixes: 'CommonPrefixes',
      contents: 'Contents',
      continuationToken: 'ContinuationToken',
      delimiter: 'Delimiter',
      encodingType: 'EncodingType',
      isTruncated: 'IsTruncated',
      keyCount: 'KeyCount',
      marker: 'Marker',
      maxKeys: 'MaxKeys',
      nextContinuationToken: 'NextContinuationToken',
      nextMarker: 'NextMarker',
      prefix: 'Prefix',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      commonPrefixes: { 'type': 'array', 'itemType': 'string' },
      contents: { 'type': 'array', 'itemType': ListObjectsResponseBodyContents },
      continuationToken: 'string',
      delimiter: 'string',
      encodingType: 'string',
      isTruncated: 'boolean',
      keyCount: 'number',
      marker: 'string',
      maxKeys: 'number',
      nextContinuationToken: 'string',
      nextMarker: 'string',
      prefix: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.commonPrefixes)) {
      $dara.Model.validateArray(this.commonPrefixes);
    }
    if(Array.isArray(this.contents)) {
      $dara.Model.validateArray(this.contents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

