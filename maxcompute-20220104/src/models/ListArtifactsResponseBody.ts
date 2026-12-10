// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsResponseBodyDataArtifacts extends $dara.Model {
  /**
   * @remarks
   * The artifact ID, which uniquely identifies an analysis artifact.
   * 
   * @example
   * 01J5ZKQ8M7N2P4R6T8V0W2X4Y6
   */
  artifactId?: string;
  /**
   * @remarks
   * The MIME type of the artifact content, such as text/markdown, text/csv, or application/json.
   * 
   * @example
   * text/markdown
   */
  contentType?: string;
  /**
   * @remarks
   * The ID of the conversation in which the artifact was generated.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * The title of the conversation in which the artifact was generated.
   * 
   * @example
   * Sales Trend Analysis for the Last 30 Days
   */
  conversationTitle?: string;
  /**
   * @remarks
   * The time when the artifact was created. The time is displayed in UTC and follows the RFC 3339 format, such as 2026-08-27T08:53:38.000Z.
   * 
   * @example
   * 2026-08-27T08:53:38.000Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The metadata of the artifact. The content varies based on the artifact type.
   * 
   * @example
   * {"bytes":20480,"sha256":"a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0","verified":true,"runId":"9f8e7d6c5b4a39281706f5e4d3c2b1a0","projectName":"odps_project"}
   */
  metadata?: { [key: string]: any };
  /**
   * @remarks
   * The relative storage path of the artifact file, which is used to retrieve the artifact content.
   * 
   * @example
   * reports/sales-trend-analysis.md
   */
  path?: string;
  /**
   * @remarks
   * The title of the artifact.
   * 
   * @example
   * Sales Trend Analysis Report for the Last 30 Days
   */
  title?: string;
  /**
   * @remarks
   * The artifact type. Valid values: dataset, table, chart, dashboard, report, sql, python, maxframe, and udf.
   * 
   * @example
   * report
   */
  type?: string;
  /**
   * @remarks
   * The time when the artifact was last updated. The time is displayed in UTC and follows the RFC 3339 format, such as 2026-08-27T08:53:38.000Z.
   * 
   * @example
   * 2026-08-27T08:53:38.000Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      artifactId: 'artifactId',
      contentType: 'contentType',
      conversationId: 'conversationId',
      conversationTitle: 'conversationTitle',
      createdAt: 'createdAt',
      metadata: 'metadata',
      path: 'path',
      title: 'title',
      type: 'type',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactId: 'string',
      contentType: 'string',
      conversationId: 'string',
      conversationTitle: 'string',
      createdAt: 'string',
      metadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      path: 'string',
      title: 'string',
      type: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    if(this.metadata) {
      $dara.Model.validateMap(this.metadata);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListArtifactsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of artifacts.
   */
  artifacts?: ListArtifactsResponseBodyDataArtifacts[];
  /**
   * @remarks
   * The maximum number of entries to return for the current request.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty string indicates that no more data is available.
   * 
   * @example
   * eyJvZmZzZXQiOjUwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The UTF-8 body of the corresponding HTML or Markdown file returned when reportPath is specified. The maximum size of a single file is 1 MiB.
   * 
   * @example
   * # SQL AI Tuning Optimization Daily Report\n\nCheck SQL jobs that consume a large amount of resources
   */
  reportContent?: string;
  /**
   * @remarks
   * Indicates whether the shared read permissions of the main account system task are used.
   */
  sharedSystemTask?: boolean;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'artifacts',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      reportContent: 'reportContent',
      sharedSystemTask: 'sharedSystemTask',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: { 'type': 'array', 'itemType': ListArtifactsResponseBodyDataArtifacts },
      maxResults: 'number',
      nextToken: 'string',
      reportContent: 'string',
      sharedSystemTask: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListArtifactsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The artifact list and pagination information.
   */
  data?: ListArtifactsResponseBodyData;
  /**
   * @remarks
   * The error code. This field is not returned if the call is successful. If the call fails, a specific error code is returned to help identify the cause of the error.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is not returned if the call is successful. If the call fails, a human-readable error description is returned.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business status code. This field is not returned if the call is successful. If the call fails, the corresponding HTTP error code is returned, such as 400, 403, 404, or 500.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID, which uniquely identifies the request. You can use this ID for troubleshooting and log correlation.
   * 
   * @example
   * A3F5B7C9-1D2E-4F6A-8B9C-0D1E2F3A4B5C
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
      data: ListArtifactsResponseBodyData,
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

