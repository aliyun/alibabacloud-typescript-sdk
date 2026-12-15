// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAnalyzerResponseBodyAnalyzerAnalyzerError extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * DELEGATED_ADMINISTRATOR_DEREGISTERED
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Access denied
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

export class GetAnalyzerResponseBodyAnalyzerConfigurationOverPrivilegedConfiguration extends $dara.Model {
  /**
   * @remarks
   * The time period used to calculate unused access.
   * 
   * @example
   * 90
   */
  unusedAccessAge?: number;
  static names(): { [key: string]: string } {
    return {
      unusedAccessAge: 'UnusedAccessAge',
    };
  }

  static types(): { [key: string]: any } {
    return {
      unusedAccessAge: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAnalyzerResponseBodyAnalyzerConfiguration extends $dara.Model {
  /**
   * @remarks
   * The configuration for the OverPrivileged type.
   */
  overPrivilegedConfiguration?: GetAnalyzerResponseBodyAnalyzerConfigurationOverPrivilegedConfiguration;
  static names(): { [key: string]: string } {
    return {
      overPrivilegedConfiguration: 'OverPrivilegedConfiguration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overPrivilegedConfiguration: GetAnalyzerResponseBodyAnalyzerConfigurationOverPrivilegedConfiguration,
    };
  }

  validate() {
    if(this.overPrivilegedConfiguration && typeof (this.overPrivilegedConfiguration as any).validate === 'function') {
      (this.overPrivilegedConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAnalyzerResponseBodyAnalyzerLastAnalyzedResource extends $dara.Model {
  /**
   * @remarks
   * The time when the analysis was last run. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2026-05-18T08:07:24Z
   */
  analyzedTime?: string;
  /**
   * @remarks
   * The ARN of the most recent resource analyzed by the Analyzer.
   * 
   * @example
   * acs:ram::1944809621972557:role/testrole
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

export class GetAnalyzerResponseBodyAnalyzer extends $dara.Model {
  /**
   * @remarks
   * The fault error message of the Analyzer.
   */
  analyzerError?: GetAnalyzerResponseBodyAnalyzerAnalyzerError;
  /**
   * @remarks
   * The ARN of the Analyzer.
   * 
   * @example
   * acs:accessanalyzer:cn-hangzhou:123456789012:analyzer/analyser1
   */
  arn?: string;
  /**
   * @remarks
   * The configuration of the Analyzer instance.
   */
  configuration?: GetAnalyzerResponseBodyAnalyzerConfiguration;
  /**
   * @remarks
   * The creation time. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2026-05-18T08:07:24Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The most recent resource analyzed by the Analyzer.
   */
  lastAnalyzedResource?: GetAnalyzerResponseBodyAnalyzerLastAnalyzedResource;
  /**
   * @remarks
   * The Analyzer name.
   * 
   * @example
   * analyzer1
   */
  name?: string;
  /**
   * @remarks
   * The scan scope of the Analyzer. Valid values:
   * - Account: account.
   * - ResourceDirectory: resource directory.
   * 
   * @example
   * Account
   */
  scope?: string;
  /**
   * @remarks
   * The status of the Analyzer. Valid values:
   * - Active: Running.
   * - Creating: Being created.
   * - Failed: Failed.
   * - Disabled: Disabled.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The type of the Analyzer. Valid values:
   * - ExternalAccess: external access.
   * - OverPrivileged: over-privileged.
   * 
   * @example
   * ExternalAccess
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerError: 'AnalyzerError',
      arn: 'Arn',
      configuration: 'Configuration',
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
      analyzerError: GetAnalyzerResponseBodyAnalyzerAnalyzerError,
      arn: 'string',
      configuration: GetAnalyzerResponseBodyAnalyzerConfiguration,
      createdTime: 'string',
      lastAnalyzedResource: GetAnalyzerResponseBodyAnalyzerLastAnalyzedResource,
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
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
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

export class GetAnalyzerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Analyzer information.
   */
  analyzer?: GetAnalyzerResponseBodyAnalyzer;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 29DC0726-CDA5-5D68-9723-5F3A044CB8ED
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      analyzer: 'Analyzer',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzer: GetAnalyzerResponseBodyAnalyzer,
      requestId: 'string',
    };
  }

  validate() {
    if(this.analyzer && typeof (this.analyzer as any).validate === 'function') {
      (this.analyzer as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

