// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAnalyzersResponseBodyAnalyzersAnalyzerError extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * RESOURCE_DIRECTORY_DELETED
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The resource directory is not enabled.
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAnalyzersResponseBodyAnalyzersLastAnalyzedResource extends $dara.Model {
  /**
   * @remarks
   * The time when the last analysis was run. The time format is ISO 8601, and the time zone is UTC.
   * 
   * @example
   * 2024-03-01T10:00:00Z
   */
  analyzedTime?: string;
  /**
   * @remarks
   * The ARN of the last resource analyzed by the analyzer.
   * 
   * @example
   * acs:oss:oss-cn-hangzhou:1234567890:my-bucket
   */
  resourceArn?: string;
  static names(): { [key: string]: string } {
    return {
      analyzedTime: 'AnalyzedTime',
      resourceArn: 'ResourceArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzedTime: 'string',
      resourceArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAnalyzersResponseBodyAnalyzers extends $dara.Model {
  /**
   * @remarks
   * The analyzer fault message.
   */
  analyzerError?: ListAnalyzersResponseBodyAnalyzersAnalyzerError;
  /**
   * @remarks
   * The ARN of the analyzer.
   * 
   * @example
   * acs:accessanalyzer:cn-hangzhou:1234567890:Analyzer/MyAnalyzer
   */
  arn?: string;
  /**
   * @remarks
   * The creation time. The time format is ISO 8601, and the time zone is UTC.
   * 
   * @example
   * 2024-02-01T08:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The last resource analyzed by the analyzer.
   */
  lastAnalyzedResource?: ListAnalyzersResponseBodyAnalyzersLastAnalyzedResource;
  /**
   * @remarks
   * The name of the analyzer.
   * 
   * @example
   * MyAnalyzer
   */
  name?: string;
  /**
   * @remarks
   * The scan scope of the analyzer.
   * 
   * @example
   * ResourceDirectory
   */
  scope?: string;
  /**
   * @remarks
   * The current status of the analyzer.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The type of the analyzer.
   * 
   * @example
   * ExternalAccess
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerError: 'AnalyzerError',
      arn: 'Arn',
      createdTime: 'CreatedTime',
      lastAnalyzedResource: 'LastAnalyzedResource',
      name: 'Name',
      scope: 'Scope',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerError: ListAnalyzersResponseBodyAnalyzersAnalyzerError,
      arn: 'string',
      createdTime: 'string',
      lastAnalyzedResource: ListAnalyzersResponseBodyAnalyzersLastAnalyzedResource,
      name: 'string',
      scope: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.analyzerError && typeof (this.analyzerError as any).validate === 'function') {
      (this.analyzerError as any).validate();
    }
    if(this.lastAnalyzedResource && typeof (this.lastAnalyzedResource as any).validate === 'function') {
      (this.lastAnalyzedResource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAnalyzersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of analyzer summary information.
   */
  analyzers?: ListAnalyzersResponseBodyAnalyzers[];
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      analyzers: 'Analyzers',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzers: { 'type': 'array', 'itemType': ListAnalyzersResponseBodyAnalyzers },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.analyzers)) {
      $dara.Model.validateArray(this.analyzers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

