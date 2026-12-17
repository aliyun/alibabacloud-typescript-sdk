// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListObjectsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the bucket.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  bucketName?: string;
  /**
   * @remarks
   * The continuation token used for listing objects. If the maximum number of objects to return is reached and the listing is not complete, the response includes NextContinuationToken as the continuation token for the next listing.
   * 
   * @example
   * test1.txt
   */
  continuationToken?: string;
  /**
   * @remarks
   * The encoding type of object names in the response. Only URL encoding is supported.
   * 
   * @example
   * url
   */
  encodingType?: string;
  /**
   * @remarks
   * The starting point for listing objects. Objects are returned in alphabetical order starting from the marker. The marker is used to paginate results. The length of this parameter must be less than 1,024 bytes. If the marker does not exist in the list during a conditional query, the listing starts from the next object in alphabetical order after the marker.
   * 
   * @example
   * a
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of objects to list. Valid values: 0 to 1000. Default value: 100.
   * 
   * @example
   * 100
   */
  maxKeys?: number;
  /**
   * @remarks
   * The prefix that returned objects must match. When you query objects by prefix, the returned object names still include the prefix. The length of this parameter must be less than 1,000 bytes.
   * 
   * @example
   * b
   */
  prefix?: string;
  /**
   * @remarks
   * The starting point for listing objects. Objects are returned in alphabetical order starting from the specified start-after value. The start-after value is used to paginate results. The length of this parameter must be less than 1,000 bytes. If the start-after value does not exist in the list during a conditional query, the listing starts from the next object in alphabetical order after the start-after value.
   * 
   * @example
   * b
   */
  startAfter?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      continuationToken: 'ContinuationToken',
      encodingType: 'EncodingType',
      marker: 'Marker',
      maxKeys: 'MaxKeys',
      prefix: 'Prefix',
      startAfter: 'StartAfter',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      continuationToken: 'string',
      encodingType: 'string',
      marker: 'string',
      maxKeys: 'number',
      prefix: 'string',
      startAfter: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

