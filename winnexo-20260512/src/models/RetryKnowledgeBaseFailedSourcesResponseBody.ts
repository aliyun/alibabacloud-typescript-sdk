// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetryKnowledgeBaseFailedSourcesResponseBodyFailedSources extends $dara.Model {
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * SampleName.pdf
   */
  name?: string;
  /**
   * @remarks
   * The ID of the data source.
   * 
   * @example
   * exampleSourceId
   */
  sourceId?: string;
  /**
   * @remarks
   * The type of the data source.
   * 
   * @example
   * string_value
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      sourceId: 'sourceId',
      sourceType: 'sourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      sourceId: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetryKnowledgeBaseFailedSourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code (ERR.* or InvalidParameter.*) indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The ID of the enterprise knowledge base directory.
   * 
   * @example
   * exampleDirectoryId
   */
  directoryId?: string;
  /**
   * @remarks
   * The number of resources successfully enqueued for retry.
   * 
   * @example
   * 1
   */
  enqueuedCount?: number;
  /**
   * @remarks
   * The list of IDs of the knowledge base sources that have been re-enqueued.
   * 
   * @example
   * ["ID"]
   */
  enqueuedIds?: string[];
  /**
   * @remarks
   * The total number of failed resources in the directory.
   * 
   * @example
   * 1
   */
  failedCount?: number;
  /**
   * @remarks
   * The list of failed data sources.
   */
  failedSources?: RetryKnowledgeBaseFailedSourcesResponseBodyFailedSources[];
  /**
   * @remarks
   * The error message. This parameter is empty if the request is successful.
   * 
   * @example
   * ok
   */
  message?: string;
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
   * The number of skipped resources that are not in the FAILED state.
   * 
   * @example
   * 1
   */
  skippedCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      directoryId: 'directoryId',
      enqueuedCount: 'enqueuedCount',
      enqueuedIds: 'enqueuedIds',
      failedCount: 'failedCount',
      failedSources: 'failedSources',
      message: 'message',
      requestId: 'requestId',
      skippedCount: 'skippedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      directoryId: 'string',
      enqueuedCount: 'number',
      enqueuedIds: { 'type': 'array', 'itemType': 'string' },
      failedCount: 'number',
      failedSources: { 'type': 'array', 'itemType': RetryKnowledgeBaseFailedSourcesResponseBodyFailedSources },
      message: 'string',
      requestId: 'string',
      skippedCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.enqueuedIds)) {
      $dara.Model.validateArray(this.enqueuedIds);
    }
    if(Array.isArray(this.failedSources)) {
      $dara.Model.validateArray(this.failedSources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

